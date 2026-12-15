// Optional GA4. Never forward WhatsApp URLs, wizard fields or project fragments.
if (/^G-[A-Z0-9]+$/.test(settings.measurementId)) {
  const key = "euca-metrics";
  const panel = document.createElement("aside");
  panel.id = "consent";
  panel.innerHTML =
    '<p>אפשר למדוד ביקורים ולחיצות על דרכי קשר עם Google Analytics? <a href="privacy.html">מידע על פרטיות</a></p><button>אישור</button><button>בלי מדידה</button>';
  document.body.append(panel);
  const settingsButton = document.createElement("button");
  settingsButton.textContent = "הגדרות מדידה";
  find("#statement").after(settingsButton);
  settingsButton.onclick = () => {
    panel.hidden = false;
    panel.querySelector("button").focus();
  };
  let enabled = false;
  function enable() {
    if (enabled) return;
    enabled = true;
    const script = document.createElement("script");
    script.src =
      "https://www.googletagmanager.com/gtag/js?id=" + settings.measurementId;
    window.dataLayer = window.dataLayer || [];
    function tag() {
      window.dataLayer.push(arguments);
    }
    tag("js", new Date());
    tag("config", settings.measurementId, {
      page_location: siteURL,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    document.head.append(script);
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      const method =
        link.protocol === "tel:"
          ? "phone"
          : link.hostname === "wa.me"
            ? link === handoff
              ? "quote"
              : "whatsapp"
            : null;
      if (method) tag("event", "contact_click", { method });
    });
  }
  function consent(allow) {
    panel.hidden = true;
    try {
      localStorage.setItem(key, allow ? "yes" : "no");
    } catch {}
    if (allow) enable();
    else if (enabled) {
      window["ga-disable-" + settings.measurementId] = true;
      location.reload();
    }
  }
  panel.querySelector("button").onclick = () => consent(true);
  panel.querySelector("button:last-child").onclick = () => consent(false);
  try {
    const previous = localStorage.getItem(key);
    panel.hidden = previous !== null;
    if (previous === "yes") enable();
  } catch {}
}
