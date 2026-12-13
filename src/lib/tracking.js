// Conversion tracking — ported from the static site's js/site.js.
export function track(event, params) {
  const payload = { event, page: window.location.pathname, ...(params || {}) };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
  if (typeof window.gtag === "function") window.gtag("event", event, params || {});
  if (typeof window.fbq === "function") window.fbq("trackCustom", event, params || {});
}
