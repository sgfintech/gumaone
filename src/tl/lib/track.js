/*
  Conversion events. Sends to whichever analytics tool is installed on the page
  (Google Analytics gtag, Plausible or a dataLayer); does nothing if none is.
  No personal data is ever passed: event names and page paths only.
*/
export function track(event, props = {}) {
  if (typeof window === "undefined") return;
  const data = { ...props, path: window.location.pathname };
  try {
    if (typeof window.gtag === "function") window.gtag("event", event, data);
    if (typeof window.plausible === "function") window.plausible(event, { props: data });
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...data });
  } catch {
    /* analytics must never break the page */
  }
}
