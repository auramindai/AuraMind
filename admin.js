import { PAYMENT_CONFIG } from "./payment-config.js";
(() => {
    "use strict";
    const $ = (id) => document.getElementById(id);
    const KEY = "auramind_admin_pw";
    let pw = sessionStorage.getItem(KEY) || "";
    let data = [];
    const open = new Set();

    const money = (c) => "$" + (c / 100).toFixed(2);
    const KIND = { initial: "Initial (setup + month 1)", monthly_only: "Monthly only", monthly: "Monthly renewal", setup_fee: "Setup fee" };

    /* tiny safe DOM builder: text is always textContent, never innerHTML */
    function h(tag, attrs = {}, ...kids) {
        const el = document.createElement(tag);
        for (const [k, v] of Object.entries(attrs)) {
            if (k === "class") el.className = v;
            else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
            else if (v !== false && v != null) el.setAttribute(k, v);
        }
        kids.flat().forEach((c) => c != null && el.append(c.nodeType ? c : document.createTextNode(c)));
        return el;
    }

    async function api(path, body) {
        if (!PAYMENT_CONFIG.apiBase) throw new Error("apiBase is not set in payment-config.js");
        const response = await fetch(PAYMENT_CONFIG.apiBase.replace(/\/$/, "") + path, {
            method: body ? "POST" : "GET",
            headers: { authorization: "Bearer " + pw, ...(body ? { "content-type": "application/json" } : {}) },
            body: body ? JSON.stringify(body) : undefined
        });
        const result = await response.json().catch(() => ({}));
        if (response.status === 401) { signOut(); throw new Error("Session expired. Please sign in again."); }
        if (!response.ok || result.ok === false) { const err = new Error(result.error || "Request failed"); err.status = response.status; throw err; }
        return result;
    }

    function toast(message) {
        const t = h("div", { class: "ad-toast", role: "status" }, message);
        document.body.append(t);
        setTimeout(() => t.remove(), 4500);
    }

    function badgeClass(label) {
        if (/Verified|Paid$/.test(label)) return "ok";
        if (/Overdue/.test(label)) return "bad";
        if (/Due|Pending|Submitted/.test(label)) return "warn";
        return "mute";
    }
    const badge = (label) => h("span", { class: "badge " + badgeClass(label) }, label);

    function signOut() {
        sessionStorage.removeItem(KEY); pw = "";
        $("dash").hidden = true; $("login").hidden = false; $("logoutBtn").hidden = true;
    }

    async function load() {
        const result = await api("/api/admin/overview");
        data = result.customers;
        $("login").hidden = true; $("dash").hidden = false; $("logoutBtn").hidden = false;
        const b = $("banner");
        b.hidden = result.emailConfigured;
        b.textContent = "Email is not configured yet (RESEND_API_KEY / EMAIL_FROM). Customers will not receive confirmations or reminders until it is set.";
        render();
    }

    function stats() {
        const pending = data.filter((c) => c.hasPending).length;
        const setup = data.filter((c) => c.setupPending && c.active).length;
        const due = data.filter((c) => c.active && /Due|Overdue/.test(c.monthlyStatus)).length;
        const out = data.reduce((s, c) => s + c.outstandingCents, 0);
        const cells = [["Customers", data.length], ["Awaiting verification", pending], ["Setup fee unpaid", setup], ["Payments due / overdue", due], ["Total outstanding", money(out)]];
        $("stats").replaceChildren(...cells.map(([l, v]) => h("div", { class: "ad-stat" }, h("small", {}, l), h("b", {}, String(v)))));
    }

    function visible() {
        const q = $("search").value.trim().toLowerCase();
        const f = $("filter").value;
        return data.filter((c) => {
            if (q && !(c.name + c.business + c.email + c.payments.map((p) => p.txid).join(" ")).toLowerCase().includes(q)) return false;
            if (f === "pending") return c.hasPending;
            if (f === "setup") return c.setupPending;
            if (f === "due") return c.active && /Due|Overdue/.test(c.monthlyStatus);
            if (f === "active") return c.active;
            return true;
        });
    }

    async function act(fn, success) {
        try { await fn(); toast(success); await load(); } catch (e) { toast(e.message); }
    }

    function verify(p) {
        const mismatch = p.amountCents !== p.expectedCents;
        const msg = mismatch
            ? `Amount mismatch: customer says ${money(p.amountCents)}, expected ${money(p.expectedCents)}.\nOnly verify if Binance shows the correct amount received. Verify anyway?`
            : `Confirm you checked TXID ${p.txid} in Binance and received ${money(p.expectedCents)}?`;
        if (!confirm(msg)) return;
        act(() => api("/api/admin/payments/" + p.id, { action: "verify", confirmMismatch: mismatch }), "Payment verified.");
    }
    function reject(p) {
        const note = prompt("Reason for rejecting (optional):", "");
        if (note === null) return;
        act(() => api("/api/admin/payments/" + p.id, { action: "reject", note }), "Payment rejected.");
    }

    function detail(c) {
        const history = h("div", { class: "ad-hist-wrap" }, h("table", { class: "ad-hist" },
            h("thead", {}, h("tr", {}, ["Submitted", "Type", "Declared", "Expected", "TXID / Order ID", "Status", ""].map((t) => h("th", {}, t)))),
            h("tbody", {}, c.payments.slice().reverse().map((p) => h("tr", {},
                h("td", {}, p.submittedAt.slice(0, 16).replace("T", " ")),
                h("td", {}, KIND[p.kind]),
                h("td", {}, money(p.amountCents), p.amountCents !== p.expectedCents ? h("span", { class: "badge bad", style: "margin-inline-start:6px" }, "mismatch") : null),
                h("td", {}, money(p.expectedCents)),
                h("td", { class: "ad-mono" }, p.txid),
                h("td", {}, h("span", { class: "badge " + (p.status === "verified" ? "ok" : p.status === "rejected" ? "bad" : "warn") }, p.status === "submitted" ? "Payment Submitted" : p.status === "verified" ? "Payment Verified" : "Rejected")),
                h("td", {}, p.status === "submitted" ? h("span", {}, h("button", { class: "ad-btn go", onclick: () => verify(p) }, "Verify"), " ", h("button", { class: "ad-btn stop", onclick: () => reject(p) }, "Reject")) : (p.note || ""))
            )))));
        const date = h("input", { type: "date", value: c.nextDueDate || "" });
        const actions = h("div", { class: "ad-actions" },
            h("span", { class: "ad-sub" }, "Next due:"), date,
            h("button", { class: "ad-btn", onclick: () => date.value && act(() => api("/api/admin/customers/" + c.id, { action: "set_due", date: date.value }), "Due date updated.") }, "Save date"),
            h("button", { class: "ad-btn", onclick: () => confirm(c.setupPending ? "Mark the setup fee as PAID (received outside the site)? Setup fee reminders will stop." : "Mark the setup fee as PENDING again?") && act(() => api("/api/admin/customers/" + c.id, { action: "set_setup", status: c.setupPending ? "paid" : "pending" }), "Setup fee updated.") }, c.setupPending ? "Mark setup fee paid" : "Mark setup fee unpaid"),
            h("button", { class: "ad-btn stop", onclick: () => confirm(c.active ? "Deactivate subscription? All reminders will stop." : "Reactivate subscription?") && act(() => api("/api/admin/customers/" + c.id, { action: "set_active", active: !c.active }), "Subscription updated.") }, c.active ? "Deactivate" : "Reactivate"));
        return h("tr", { class: "ad-detail" }, h("td", { colspan: "7" }, actions, history));
    }

    function render() {
        stats();
        const list = visible();
        $("empty").hidden = data.length > 0;
        const rows = [];
        list.forEach((c) => {
            const toggle = () => { open.has(c.id) ? open.delete(c.id) : open.add(c.id); render(); };
            rows.push(h("tr", { class: "ad-row", tabindex: "0", "aria-expanded": String(open.has(c.id)), onclick: toggle, onkeydown: (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle()) },
                h("td", {}, h("div", { class: "ad-name" }, c.name), h("div", { class: "ad-sub" }, c.business), h("div", { class: "ad-sub" }, c.email)),
                h("td", {}, c.planName, h("div", { class: "ad-sub" }, c.paymentOption === "initial" ? "Option A: initial" : "Option B: monthly only")),
                h("td", {}, badge(c.initialStatus)),
                h("td", {}, badge(c.monthlyStatus), h("div", { class: "ad-sub" }, money(c.monthlyCents) + " / month")),
                h("td", {}, badge(c.setupStatus)),
                h("td", {}, c.outstandingCents ? h("b", { style: "color:#fff" }, money(c.outstandingCents)) : h("span", { class: "ad-sub" }, "$0.00")),
                h("td", {}, c.nextDueDate || "\u2014", c.daysToDue !== null && c.active ? h("div", { class: "ad-sub" }, c.daysToDue < 0 ? `${-c.daysToDue}d overdue` : `in ${c.daysToDue}d`) : null)));
            if (open.has(c.id)) rows.push(detail(c));
        });
        $("rows").replaceChildren(...rows);
    }

    async function reminders(dryRun) {
        if (!dryRun && !confirm("Send all due reminders now? Each reminder is only ever sent once per stage.")) return;
        try {
            const { report } = await api("/api/admin/reminders", { dryRun });
            const el = $("report"); el.hidden = false;
            el.replaceChildren(
                h("b", {}, dryRun ? "Preview (nothing sent)" : "Reminder run complete"),
                h("div", {}, `Sent ${report.sent} · Failed ${report.failed} · Skipped ${report.skipped} · Email configured: ${report.emailConfigured ? "yes" : "NO"}`),
                ...report.items.map((i) => h("div", { class: "ad-sub" }, `${i.customer} (${i.stage}, due ${i.dueDate}): ${i.result}${i.includesSetupFee ? " + setup fee" : ""}`)),
                report.items.length ? null : h("div", { class: "ad-sub" }, "No reminders are due today.")
            );
        } catch (e) { toast(e.message); }
    }

    $("loginForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        pw = $("pw").value; $("loginError").textContent = "";
        try { await load(); sessionStorage.setItem(KEY, pw); $("pw").value = ""; }
        catch (err) { $("loginError").textContent = err.message; pw = ""; }
    });
    $("logoutBtn").addEventListener("click", signOut);
    $("refreshBtn").addEventListener("click", () => load().catch((e) => toast(e.message)));
    $("previewBtn").addEventListener("click", () => reminders(true));
    $("sendBtn").addEventListener("click", () => reminders(false));
    $("search").addEventListener("input", render);
    $("filter").addEventListener("change", render);
    if (pw) load().catch(() => signOut());
})();
