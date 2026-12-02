export function track(name: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  try {
    if (localStorage.getItem("akru-consent") !== "granted") return;
  } catch {
    return;
  }
  const w = window as Window & { dataLayer?: object[]; gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...(params || {}) });
  if (typeof w.gtag === "function") w.gtag("event", name, params || {});
  if (typeof w.fbq === "function") w.fbq("trackCustom", name, params || {});
}
