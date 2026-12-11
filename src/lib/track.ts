/** Sends a GA4 event if the Google tag is on the page. Never throws: analytics must not break a form. */
export function track(name: string, params: Record<string, unknown> = {}): void {
  try {
    const g = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof g === "function") g("event", name, params);
  } catch {
    /* ignore */
  }
}
