// Cloudflare Web Analytics (cookieless, no personal data, free). The token is public: it is visible in every page's HTML.
// Get it in the Cloudflare dashboard: Analytics & Logs > Web Analytics > autoglobalsupply.com > Manage site > JS snippet ("token").
// Set Dec 9 2026 (site set to "Enable with JS Snippet installation" in the dashboard). Empty = off.
export const CF_WEB_ANALYTICS_TOKEN = "81dcdb1c11894bcead2b2f377fcf0ac3";

export const analyticsEnabled = CF_WEB_ANALYTICS_TOKEN.length > 0;
