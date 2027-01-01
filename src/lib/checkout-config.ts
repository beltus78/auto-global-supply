/**
 * Online checkout for the fixed-price listings (owner decision, Dec 30 2026).
 * Set to true only once the Worker has the secrets STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET.
 * While false, "Order now" keeps opening the request form and /checkout does not exist.
 * VITE_CHECKOUT=1 turns it on for a local test build.
 */
const LIVE = false;
export const CHECKOUT_ENABLED: boolean = LIVE || import.meta.env["VITE_CHECKOUT"] === "1";
export const MAX_QTY = 10;
