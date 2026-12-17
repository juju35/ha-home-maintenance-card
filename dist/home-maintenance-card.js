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

    const night =
      h.themes?.darkMode ?? matchMedia("(prefers-color-scheme: dark)").matches;
    const status = x
      ? x.left <= 0
        ? headline
        : progress >= 0.8
          ? t("Bientôt", "Due soon")
          : t("À jour", "On track")
      : t("Indisponible", "Unavailable");
    const subtitle = x
      ? x.left <= 0
        ? t("À faire", "Due")
        : headline + " " + t("restants", "left")
      : headline;
    const html = `<ha-card style="--c:${x ? color : "var(--secondary-text-color,#808890)"}"><style>
    :host{display:block;min-width:0}
    ha-card{display:block;overflow:hidden;container-type:inline-size;color:var(--primary-text-color,#212121);background:var(--card-background-color,#fff);border-radius:var(--ha-card-border-radius,12px);--ink:color-mix(in srgb,var(--c) 70%,var(--primary-text-color,#212121));--wash:color-mix(in srgb,var(--c) 15%,var(--card-background-color,#fff));--muted:var(--secondary-text-color,#727272)}
    .hdr{position:relative;height:90px;overflow:hidden;background:linear-gradient(#f6f2e9,#e5ddd1)}
    .night{background:linear-gradient(#26323c,#18242c)}
    .ground{position:absolute;inset:auto 0 0;height:7px;background:#b7895e}
    .night .ground{filter:brightness(.58)}
    .scene{position:absolute;width:106px;right:10px;bottom:7px}
    .night .scene{filter:brightness(.8)}
    .head{position:absolute;left:14px;right:125px;top:14px;display:flex;align-items:flex-start;gap:12px}
    .badge-icon{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--wash);color:var(--ink)}
    .titles{min-width:0;flex:1}
    .name,.sub,.pill{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .name{font-size:16px;font-weight:700;line-height:20px}
    .sub{font-size:12px;line-height:19px;color:var(--muted)}
    .pill{box-sizing:border-box;max-width:100%;width:fit-content;padding:3px 9px;border-radius:20px;color:var(--ink);background:var(--wash);border:1px solid color-mix(in srgb,var(--c) 35%,transparent);font-size:12px;font-weight:600;line-height:16px}
    .pill:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--c);margin-right:6px;vertical-align:1px}
    .body{padding:12px 14px 14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;overflow-wrap:anywhere}
    .tile{background:var(--secondary-background-color,rgba(127,127,127,.13));padding:10px 12px;border-radius:10px;font-size:11px;line-height:14px;font-weight:600;color:var(--muted)}
    .tile b{display:block;color:var(--primary-text-color,#212121);font-size:18px;line-height:23px;margin-top:1px}
    .tile:last-of-type:nth-of-type(odd),footer,button{grid-column:1/-1}
    footer{font-size:12px;line-height:17px;color:var(--muted);padding-top:2px}
    button{min-height:32px;border:1px solid color-mix(in srgb,var(--c) 75%,transparent);border-radius:18px;background:color-mix(in srgb,var(--c) 9%,transparent);color:var(--ink);font:inherit;font-weight:600;font-size:13px;cursor:pointer}
    button:focus-visible{outline:2px solid var(--primary-color,var(--c));outline-offset:2px}
    @container (min-width:435px){.pill{position:absolute;right:0;top:0;max-width:46%}.name{max-width:54%}}
    @container (max-width:365px){.badge-icon{display:none}.scene{width:86px}.head{right:102px}}
    @container (max-width:280px){.head{right:14px}.scene{opacity:.18}.tile{grid-column:1/-1}}
    @media(prefers-reduced-motion:no-preference){.fabric{transform-origin:50px 31px;animation:sway 4s ease-in-out infinite alternate}@keyframes sway{to{transform:skewX(5deg)}}}
    </style>
    <div class="hdr ${night ? "night" : ""}"><div class="ground"></div>
    <svg aria-hidden="true" class="scene" viewBox="0 0 106 80"><path fill="none" stroke="#61747d" stroke-width="6" d="M33 35V22q0-5 5-5h30q5 0 5 5v13"/><rect x="38" y="13" width="30" height="8" rx="3" fill="#435561"/><rect x="6" y="30" width="94" height="49" rx="5" fill="#387a78"/><path fill="#59a9a0" d="M6 48V35q0-5 5-5h84q5 0 5 5v13Z"/><path stroke="#255956" stroke-width="3" d="M6 49h94"/><g fill="#f4c274" stroke="#846842"><rect x="19" y="42" width="11" height="15" rx="2"/><rect x="76" y="42" width="11" height="15" rx="2"/></g><rect x="19" y="65" width="68" height="6" rx="3" fill="#245d5a"/><rect x="19" y="65" width="${progress * 68}" height="6" rx="3" fill="#ffe2a1"/></svg>
    <div class="head"><div class="badge-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M14 4a6 6 0 0 0-5 8L2 19l3 3 7-7a6 6 0 0 0 8-7l-4 4-4-4 4-4Z"/></svg></div>
    <div class="titles"><div class="name" title="${esc(title)}">${esc(title)}</div><div class="sub">${esc(subtitle)}</div><div class="pill">${esc(status)}</div></div></div></div>
    <div class="body">${rows.map(([k, v]) => `<div class="tile">${esc(k)}<b>${esc(v)}</b></div>`).join("")}<footer>${esc(note)}</footer>${action}</div></ha-card>`;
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
