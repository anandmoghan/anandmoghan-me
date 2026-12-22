declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: string, targetId: string | Date, config?: Record<string, unknown>) => void;
  }
}

/** Records where a visitor came from (?ref= or ?utm_source=) as a GA event. */
export function trackRedirectSource(source: string): void {
  window.gtag?.('event', `ref_${source}`);
}
