/* =========================================================
   AURAMIND — PAYMENT CONFIGURATION (single source of truth)
   Used by the checkout page (browser) AND the backend (emails,
   amount validation). Contains NO secrets: Binance request links
   and a receiving address are public by nature.

   To enable a payment option, paste its Binance "Request to pay"
   link below. An option with an empty link shows customers a
   "we'll send you the payment link" message instead of a broken
   button, so nothing is ever faked.
========================================================= */
export const PAYMENT_CONFIG = {
    siteUrl: "https://aiauramind.com",

    /* URL of your payments backend (the Cloudflare Worker), e.g.
       "https://auramind-api.YOURNAME.workers.dev" (no trailing slash).
       Until this is set, checkout cannot submit payment confirmations. */
    apiBase: "https://auramind-api.auramind-cy.workers.dev",
    whatsappNumber: "15734095760",
    currency: "USDT",
    setupFee: 200,

    /* Optional: your Binance USDT (TRON / TRC20) deposit address.
       When filled in, checkout also offers an on-chain payment with a
       Copy Address button and the TRC20 network warning. */
    walletAddress: "",
    network: "TRON (TRC20)",

    /* Optional: Binance request link for the $200 setup fee. */
    setupFeeLink: "https://app.binance.com/uni-qr/request-to-pay?billOrderId=470865695693152257&billType=request_a_payment",

    plans: {
        starter: {
            name: "Starter",
            initial: 299.90,
            monthly: 99.90,
            links: {
                initial: "https://app.binance.com/uni-qr/request-to-pay?billOrderId=470078911539339264&billType=request_a_payment",
                monthly: "https://app.binance.com/uni-qr/request-to-pay?billOrderId=470865326658437120&billType=request_a_payment"
            }
        },
        business: {
            name: "Business",
            initial: 399.90,
            monthly: 199.90,
            links: {
                initial: "https://app.binance.com/uni-qr/request-to-pay?billOrderId=470079545226821632&billType=request_a_payment",
                monthly: "https://app.binance.com/uni-qr/request-to-pay?billOrderId=470865449081380864&billType=request_a_payment"
            }
        },
        pro: {
            name: "Pro",
            initial: 500,
            monthly: 300,
            links: {
                initial: "https://app.binance.com/uni-qr/request-to-pay?billOrderId=470079676012068864&billType=request_a_payment",
                monthly: "https://app.binance.com/uni-qr/request-to-pay?billOrderId=470865586346008576&billType=request_a_payment"
            }
        }
    }
};
