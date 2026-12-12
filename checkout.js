import { PAYMENT_CONFIG as CFG } from "./payment-config.js";

const $ = (id) => document.getElementById(id);
const fmt = (n) => "$" + Number(n).toFixed(2);
const usdt = (n) => Number(n).toFixed(2);
const params = new URLSearchParams(location.search);
const API = (CFG.apiBase || "").replace(/\/$/, "");

const state = { plan: null, option: null, returning: null, customer: null, token: "" };

const OPTION_TITLE = {
    initial: "Initial payment (setup fee + month 1)",
    monthly_only: "Monthly subscription only",
    monthly: "Monthly subscription renewal",
    setup_fee: "One-time setup fee"
};

function amountFor(plan, kind) {
    const p = CFG.plans[plan];
    if (!p) return 0;
    if (kind === "initial") return p.initial;
    if (kind === "setup_fee") return CFG.setupFee;
    return p.monthly;
}

function linkFor(plan, kind) {
    const p = CFG.plans[plan];
    if (kind === "initial") return p.links.initial;
    if (kind === "setup_fee") return CFG.setupFeeLink;
    return p.links.monthly;
}

const waLink = (text) => `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(text)}`;
const show = (el, on = true) => { el.hidden = !on; };

/* ---------- static prices from the single config ---------- */
function paintPrices() {
    Object.entries(CFG.plans).forEach(([key, p]) => {
        document.querySelectorAll(`[data-price-initial="${key}"]`).forEach((n) => (n.textContent = fmt(p.initial)));
        document.querySelectorAll(`[data-price-monthly="${key}"]`).forEach((n) => (n.textContent = fmt(p.monthly)));
    });
}

function paintOptionAmounts() {
    if (!state.plan) return;
    document.querySelectorAll("[data-opt-amount]").forEach((n) => {
        n.textContent = usdt(amountFor(state.plan, n.dataset.optAmount));
    });
}

/* ---------- step flow ---------- */
function kind() {
    return state.returning || state.option;
}

function renderSummary() {
    const k = kind();
    $("sumPlan").textContent = state.plan ? CFG.plans[state.plan].name : "Not selected";
    $("sumOption").textContent = k ? OPTION_TITLE[k] : "Not selected";
    $("sumAmount").textContent = state.plan && k ? usdt(amountFor(state.plan, k)) + " USDT" : "\u2014";
    show($("sumOutstanding"), k === "monthly_only" || (k === "monthly" && state.customer && state.customer.setupPending));
}

function onPlanChange() {
    paintOptionAmounts();
    show($("stepOption"), true);
    // changing package after reaching payment resets the later steps
    show($("stepPay"), false);
    show($("stepConfirm"), false);
    renderSummary();
    updateContinue();
}

function updateContinue() {
    const needsAck = state.option === "monthly_only";
    show($("setupWarning"), needsAck);
    $("continueBtn").disabled = !state.option || (needsAck && !$("ackSetup").checked);
}

function buildSteps(k, hasLink, hasAddress) {
    const steps = [];
    if (hasLink) {
        steps.push("Tap <b>Pay with Binance</b> above. The Binance app opens with a payment request for the exact amount.");
        steps.push("Check that the amount and the recipient (<b>AuraMind AI</b>) are correct, then confirm the payment.");
    } else {
        steps.push("Request your payment link from us on WhatsApp, then open it in Binance.");
        steps.push("Check the amount and recipient, then confirm the payment.");
    }
    if (hasAddress) {
        steps.push("<b>Paying on-chain instead?</b> In Binance or another wallet choose <b>USDT</b>, select the <b>TRON (TRC20)</b> network, scan the QR or paste the address above, and enter the exact amount.");
    }
    steps.push("Copy the <b>transaction ID (TXID)</b>. For a Binance Pay payment this is the order ID shown in your payment details.");
    steps.push("Submit the transaction details in the confirmation form below.");
    return steps;
}

function showPayment() {
    const k = kind();
    const amount = amountFor(state.plan, k);
    const plan = CFG.plans[state.plan];
    $("dueAmount").textContent = usdt(amount);
    $("dueLabel").textContent = `${plan.name} · ${OPTION_TITLE[k]}`;
    $("dueIncludes").textContent =
        k === "initial" ? `This payment includes the one-time ${fmt(CFG.setupFee)} setup fee plus your first month of subscription (${fmt(plan.monthly)}).`
        : k === "monthly_only" ? `This covers your first monthly subscription only. The one-time ${fmt(CFG.setupFee)} setup fee remains outstanding and is not included.`
        : k === "monthly" ? "This covers one month of your subscription."
        : "This is the one-time setup fee. It does not include any subscription month.";

    const link = linkFor(state.plan, k);
    show($("payLinkBlock"), !!link);
    show($("noLinkBlock"), !link);
    if (link) {
        $("payLink").href = link;
        $("payLink").textContent = `Pay ${usdt(amount)} USDT with Binance`;
    } else {
        $("noLinkWhatsapp").href = waLink(`Hi AuraMind, please send me the Binance payment link for ${plan.name}: ${OPTION_TITLE[k]} (${usdt(amount)} USDT).`);
    }

    const hasAddress = !!CFG.walletAddress;
    show($("onchainBlock"), hasAddress);
    if (hasAddress) {
        $("networkName").textContent = `USDT · ${CFG.network}`;
        $("walletAddress").textContent = CFG.walletAddress;
    }
    $("stepsList").innerHTML = buildSteps(k, !!link, hasAddress).map((s) => `<li>${s}</li>`).join("");

    // confirmation form prefill
    $("fPlan").value = plan.name;
    $("fOption").value = OPTION_TITLE[k];
    $("fAmount").value = usdt(amount);

    show($("stepPay"), true);
    show($("stepConfirm"), true);
    renderSummary();
    $("stepPay").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- copy helpers ---------- */
async function copy(text, button, done) {
    const original = button.textContent;
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        const area = document.createElement("textarea");
        area.value = text; area.style.position = "fixed"; area.style.opacity = "0";
        document.body.appendChild(area); area.select();
        try { document.execCommand("copy"); } catch { /* ignore */ }
        area.remove();
    }
    button.textContent = done;
    setTimeout(() => (button.textContent = original), 2000);
}

/* ---------- form ---------- */
function setError(name, message) {
    const el = document.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = message || "";
    const input = document.querySelector(`[name="${name}"]`);
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validate(data) {
    let ok = true;
    const rules = {
        name: [data.name.length >= 2, "Please enter your full name."],
        business: [data.business.length >= 2, "Please enter your business name."],
        email: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email), "Please enter a valid email address."],
        amount: [Number.isFinite(data.amount) && data.amount > 0, "Enter the amount you paid, for example 99.90."],
        txid: [/^[A-Za-z0-9_\-:.]{6,128}$/.test(data.txid), "Enter the transaction ID without spaces (at least 6 characters)."]
    };
    Object.entries(rules).forEach(([field, [valid, message]]) => {
        setError(field, valid ? "" : message);
        if (!valid) ok = false;
    });
    return ok;
}

async function submitForm(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = new FormData(form);
    const data = {
        name: String(raw.get("name") || "").trim(),
        business: String(raw.get("business") || "").trim(),
        email: String(raw.get("email") || "").trim(),
        amount: Number(String(raw.get("amount") || "").replace(",", ".")),
        txid: String(raw.get("txid") || "").trim(),
        website: String(raw.get("website") || "")
    };
    const err = $("formError");
    show(err, false);
    if (!validate(data)) {
        const first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus();
        return;
    }
    const button = $("submitBtn");
    button.disabled = true;
    button.classList.add("is-loading");
    button.querySelector(".co-btn-label").textContent = "Submitting\u2026";
    try {
        if (!API) throw new Error("Payment submission is not available yet. Please message us on WhatsApp with your transaction ID.");
        const response = await fetch(`${API}/api/payments`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ ...data, plan: state.plan, kind: kind(), token: state.token })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) throw new Error(result.error || "We couldn't submit your details. Please try again.");
        show(form, false);
        show($("success"), true);
        $("success").scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (error) {
        err.textContent = error.message === "Failed to fetch"
            ? "Network problem. Please check your connection and try again. Your details have not been lost."
            : error.message;
        show(err, true);
        button.disabled = false;
        button.classList.remove("is-loading");
        button.querySelector(".co-btn-label").textContent = "Submit Payment Confirmation";
    }
}

/* ---------- returning customers (private email link) ---------- */
async function loadReturning(token, type) {
    state.token = token;
    try {
        const response = await fetch(`${API}/api/customer?token=${encodeURIComponent(token)}`);
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.error);
        const c = result.customer;
        state.customer = c;
        state.plan = c.plan;
        state.returning = type === "setup" ? "setup_fee" : "monthly";
        $("fName").value = c.name; $("fBusiness").value = c.business; $("fEmail").value = c.email;
        ["fName", "fBusiness", "fEmail"].forEach((id) => ($(id).readOnly = true));
        show($("stepPlan"), false);
        show($("stepOption"), false);
        $("payNum").textContent = "1";
        $("confirmNum").textContent = "2";
        const plan = CFG.plans[c.plan];
        $("returningTitle").textContent = `Hi ${c.name.split(" ")[0]}, your ${plan.name} payment`;
        $("returningText").textContent = state.returning === "setup_fee"
            ? (c.setupPending
                ? `Your one-time ${fmt(CFG.setupFee)} setup fee is still outstanding. Paying it stops the monthly setup-fee reminders once we have verified it.`
                : "Your setup fee is already paid and verified. No further payment is needed for it.")
            : `Your monthly subscription is ${fmt(plan.monthly)}.${c.setupPending ? ` Your ${fmt(CFG.setupFee)} setup fee is outstanding separately; you can pay it from the link in your reminder email.` : ""}`;
        show($("returning"), true);
        if (state.returning === "setup_fee" && !c.setupPending) return;
        showPayment();
        window.scrollTo({ top: 0 });
    } catch (error) {
        $("loadError").textContent = "This payment link is invalid or has expired. Please contact us on WhatsApp and we will help straight away.";
        show($("loadError"), true);
    }
}

/* ---------- boot ---------- */
function init() {
    paintPrices();
    $("helpLink").href = waLink("Hi AuraMind, I need help with my payment.");

    document.querySelectorAll('input[name="plan"]').forEach((r) =>
        r.addEventListener("change", () => { state.plan = r.value; onPlanChange(); }));
    document.querySelectorAll('input[name="option"]').forEach((r) =>
        r.addEventListener("change", () => { state.option = r.value; show($("stepPay"), false); show($("stepConfirm"), false); renderSummary(); updateContinue(); }));
    $("ackSetup").addEventListener("change", updateContinue);
    $("continueBtn").addEventListener("click", showPayment);
    $("copyAddressBtn").addEventListener("click", (e) => copy(CFG.walletAddress, e.currentTarget, "Copied \u2713"));
    $("copyLinkBtn").addEventListener("click", (e) => copy($("payLink").href, e.currentTarget, "Link copied \u2713"));
    $("confirmForm").addEventListener("submit", submitForm);
    $("confirmForm").addEventListener("input", (e) => { if (e.target.name) setError(e.target.name, ""); });

    const token = params.get("c");
    if (token) return loadReturning(token, params.get("type"));

    const plan = (params.get("plan") || "").toLowerCase();
    if (CFG.plans[plan]) {
        document.querySelector(`input[name="plan"][value="${plan}"]`).checked = true;
        state.plan = plan;
        onPlanChange();
        const opt = params.get("option");
        const map = { initial: "initial", monthly: "monthly_only" };
        if (map[opt]) {
            document.querySelector(`input[name="option"][value="${map[opt]}"]`).checked = true;
            state.option = map[opt];
            renderSummary(); updateContinue();
        }
    }
}

init();
