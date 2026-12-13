/**
 * Detects vendor pitches (logistics, freight, SEO, marketing, web design) sent through
 * the site forms. Matching messages are still saved in D1 but do not email the sales inbox.
 * Patterns are phrased as sales pitches so real parts buyers are not caught.
 */
const PITCH = [
  /freight\s*forward/i,
  /logistics?\s+(company|services?|solutions?|provider|partner|agent)/i,
  /(forwarding|cargo)\s+(agent|company|services?|solutions?|rates?)|\bshipping\s+agents?\b|\b(we|our\s+company)\s+(offer|provide)s?\s+(shipping|logistics)/i,
  /\b(our|competitive|best)\s+(shipping|freight|cargo)\s+(rates?|prices?)/i,
  /\b(customs\s+clearance|fcl|lcl|3pl|ocean\s+freight|air\s+freight|sea\s+freight)\b/i,
  /\bseo\b|search\s+engine\s+optimi[sz]ation|rank(ing)?\s+(on|in)\s+google|first\s+page\s+of\s+google|backlinks?/i,
  /\b(web\s*design|website\s+(redesign|development)|digital\s+marketing|lead\s+generation|marketing\s+services?)\b/i,
];

export function looksLikePitch(...parts: (string | null | undefined)[]): boolean {
  const text = parts.filter(Boolean).join("\n");
  return PITCH.some((re) => re.test(text));
}
