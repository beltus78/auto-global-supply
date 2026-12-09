// Cloudflare Web Analytics (cookieless, no personal data, free). The token is public: it is visible in every page's HTML.
// Get it in the Cloudflare dashboard: Analytics & Logs > Web Analytics > autoglobalsupply.com > Manage site > JS snippet ("token").
// Empty = no analytics script is added and the privacy page keeps saying no analytics is used.
export const CF_WEB_ANALYTICS_TOKEN = "";

export const analyticsEnabled = CF_WEB_ANALYTICS_TOKEN.length > 0;
