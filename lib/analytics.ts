function id(storage: Storage, key: string) {
  let v = storage.getItem(key);
  if (!v) {
    v = crypto.randomUUID();
    storage.setItem(key, v);
  }
  return v;
}

export function track(event: "pageview" | "form_open" | "form_submit" = "pageview") {
  if (typeof window === "undefined") return;
  try {
    const ua = navigator.userAgent;
    const device = /Mobi|Android|iPhone/i.test(ua) ? "mobile" : /iPad|Tablet/i.test(ua) ? "tablet" : "desktop";
    const browser = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Outro";
    let referrer = "";
    try {
      if (document.referrer) {
        const h = new URL(document.referrer).hostname;
        if (h !== location.hostname) referrer = h;
      }
    } catch {}
    const body = JSON.stringify({
      visitor_id: id(localStorage, "px_vid"),
      session_id: id(sessionStorage, "px_sid"),
      event,
      path: location.pathname,
      referrer,
      utm_source: new URLSearchParams(location.search).get("utm_source")?.slice(0, 100) ?? "",
      device,
      browser,
      language: navigator.language.slice(0, 20),
    });
    fetch("/api/public/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {}
}
