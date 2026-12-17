(()=>{
function calculate(now, last, interval) {
  if (
    ![now, last, interval].every(Number.isFinite) ||
    interval <= 0 ||
    last > now
  )
    return null;
  const elapsed = now - last;
  return {
    elapsed,
    left: interval - elapsed,
    progress: Math.min(1, elapsed / interval),
  };
}


const tag = "home-maintenance-card";
const fields = [
  ["last", "Dernier entretien (date)|Last service (date)", "input_datetime"],
  [
    "interval",
    "Intervalle (jours ou unités)|Interval (days or units)",
    "number",
    0.1,
  ],
  [
    "usage",
    "Compteur cumulatif (facultatif)|Optional cumulative meter",
    "sensor",
  ],
  ["baseline", "Index au dernier entretien|Last meter reading", "input_number"],
];
const defaults = { interval: 90 };
const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const numeric = (v) => (v == null || String(v).trim() === "" ? NaN : Number(v));
class Card extends HTMLElement {
  static getConfigElement() {
    return document.createElement(tag + "-editor");
  }
  static getStubConfig(hass) {
    const c = { ...defaults };
    for (const [key, , domain, device] of fields)
      if (["temperature", "humidity", "weather"].includes(key) && !c[key]) {
        const e = Object.values(hass.states).find(
          (x) =>
            x.entity_id.startsWith(domain + ".") &&
            (!device || x.attributes.device_class === device),
        );
        if (e) c[key] = e.entity_id;
      }
    return c;
  }
  getCardSize() {
    return 4;
  }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  setConfig(c) {
    this.c = { ...defaults, ...c };
    this.draw();
  }
  set hass(h) {
    this.h = h;
    this.draw();
  }
  connectedCallback() {
    this.timer = setInterval(() => this.draw(), 60000);
    this.draw();
  }
  disconnectedCallback() {
    clearInterval(this.timer);
  }

  draw() {
    if (!this.isConnected || !this.h || !this.c) return;
    const h = this.h,
      c = this.c,
      fr = h.language?.startsWith("fr"),
      t = (f, e) => (fr ? f : e);
    const state = (k) => h.states[c[k]],
      read = (k) => numeric(state(k)?.state);
    const fmt = (n) =>
      new Intl.NumberFormat(fr ? "fr" : "en", {
        maximumFractionDigits: 1,
      }).format(n);
    let title = c.title || t("Entretien", "Home Maintenance"),
      headline = t("Données indisponibles", "Data unavailable"),
      note = t(
        "Vérifiez les entités dans la configuration.",
        "Check configured entities.",
      ),
      rows = [],
      progress = 0,
      action = "",
      color = "#37977d";
    const date = new Intl.DateTimeFormat("sv-SE", {
      timeZone: h.config.time_zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    const day = (s) => Date.parse(s + "T00:00:00Z") / 86400000;
    const usage = !!c.usage,
      unit = usage
        ? state("usage")?.attributes.unit_of_measurement || t("unités", "units")
        : t("jours", "days");
    const now = usage ? read("usage") : day(date),
      last = usage ? read("baseline") : day(state("last")?.state?.slice(0, 10));
    const x = calculate(now, last, numeric(c.interval));
    if (x) {
      progress = x.progress;
      color = x.left <= 0 ? "#d45c50" : progress >= 0.8 ? "#cb9021" : color;
      headline =
        x.left <= 0
          ? t("Entretien à faire", "Service due")
          : fmt(x.left) + " " + unit;
      note =
        x.left <= 0
          ? t("Échéance atteinte", "Interval reached")
          : t("avant le prochain entretien", "until next service");
      rows = [
        [
          t("Utilisation", "Usage"),
          fmt(x.elapsed) + " / " + fmt(c.interval) + " " + unit,
        ],
        [
          t("Dernier entretien", "Last service"),
          usage ? fmt(last) + " " + unit : state("last").state,
        ],
      ];
      if (
        usage
          ? c.baseline?.startsWith("input_number.")
          : c.last?.startsWith("input_datetime.") &&
            state("last").attributes.has_date
      )
        action =
          '<button type="button">' +
          t("Entretien effectué", "Mark serviced") +
          "</button>";
    }

    const html = `<ha-card><style>
 :host{display:block}article{padding:18px;color:var(--primary-text-color);font:14px/1.45 var(--primary-font-family,sans-serif);--accent:${color}}
 h2{font-size:17px;font-weight:550;margin:0 0 12px}
 section{display:flex;align-items:center;gap:12px;background:color-mix(in srgb,var(--accent) 11%,transparent);border-radius:16px;padding:14px;overflow-wrap:anywhere}
 svg{width:32%;max-width:145px;flex-shrink:0;color:var(--accent)}
 strong{font-size:clamp(19px,4vw,25px);line-height:1.15;display:block;margin-bottom:6px}
 small{font-size:13px}p{display:flex;justify-content:space-between;gap:12px;margin:12px 0 0;overflow-wrap:anywhere}b{text-align:right;font-weight:550}
 meter{width:100%;height:12px;margin-top:8px;accent-color:var(--accent)}
 button{font:inherit;border:0;border-radius:20px;padding:9px 16px;margin-top:14px;color:var(--text-primary-color,white);background:var(--primary-color);cursor:pointer}
 </style><article><h2>${esc(title)}</h2><section>
 <svg aria-hidden="true" viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><circle cx="60" cy="50" r="41" opacity=".22"/><circle cx="60" cy="50" r="41" pathLength="100" stroke-width="8" stroke-dasharray="${progress * 100} 100" transform="rotate(-90 60 50)"/><path d="M37 50l16 16 30-33" stroke-width="8"/></svg>
 <div><strong>${esc(headline)}</strong><small>${esc(note)}</small></div></section>
 ${rows.map(([k, v]) => `<p><span>${esc(k)}</span><b>${esc(v)}</b></p>`).join("")}
 ${action}</article></ha-card>`;
    if (this.previous !== html) {
      this.shadowRoot.innerHTML = html;
      this.previous = html;
      const button = this.shadowRoot.querySelector("button");
      if (button)
        button.onclick = async () => {
          if (
            !window.confirm(
              t("Enregistrer cet entretien dans ", "Record service in ") +
                (usage ? c.baseline : c.last) +
                " ?",
            )
          )
            return;
          button.disabled = true;
          try {
            if (usage)
              await h.callService("input_number", "set_value", {
                entity_id: c.baseline,
                value: now,
              });
            else
              await h.callService("input_datetime", "set_datetime", {
                entity_id: c.last,
                date,
              });
          } catch {
            button.textContent = t("Échec · réessayer", "Failed · retry");
          } finally {
            button.disabled = false;
          }
        };
    }
  }
}
class Editor extends HTMLElement {
  setConfig(c) {
    this.config = c;
    this.update();
  }
  set hass(h) {
    this.h = h;
    this.update();
  }
  update() {
    if (!this.h || !this.config) return;
    if (!this.form) {
      this.form = document.createElement("ha-form");
      this.append(this.form);
      this.form.schema = [["title", "Titre|Title"], ...fields].map(
        ([name, label, domain, device]) => ({
          name,
          selector: !domain
            ? { text: {} }
            : domain === "number"
              ? {
                  number: { mode: "box", min: device, max: 1000000, step: 0.1 },
                }
              : {
                  entity: {
                    domain,
                    ...(device ? { device_class: device } : {}),
                  },
                },
        }),
      );
      this.form.computeLabel = ({ name }) =>
        (fields.find((f) => f[0] === name)?.[1] || "Titre|Title").split("|")[
          this.h.language?.startsWith("fr") ? 0 : 1
        ];
      this.form.addEventListener("value-changed", (e) => {
        this.config = { ...this.config, ...e.detail.value };
        this.dispatchEvent(
          new CustomEvent("config-changed", {
            detail: { config: this.config },
            bubbles: true,
            composed: true,
          }),
        );
      });
    }
    this.form.hass = this.h;
    this.form.data = { ...defaults, ...this.config };
  }
}
if (!customElements.get(tag)) {
  customElements.define(tag + "-editor", Editor);
  customElements.define(tag, Card);
  (window.customCards ??= []).push({
    type: tag,
    name: "Home Maintenance",
    description:
      "Track service intervals in days or cumulative usage and record completed maintenance.",
    preview: true,
  });
}

})();
