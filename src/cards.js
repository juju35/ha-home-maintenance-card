import {
  readJournal,
  resolveEntry,
  recordService,
  withJournalLock,
} from "./journal.js";
import { backdrop, artwork, equipment } from "./artwork.js";
import { tag, fields, defaults } from "./core.js";
import { esc, numeric, languageFor } from "./helpers.js";
import { STRINGS } from "./i18n/strings.js";
import { rcMorph } from "./in-place-redraw.js";
import { priority, annual, gauge } from "./maintenance-math.js";
import { styles } from "./styles.js";
export class Card extends HTMLElement {
  static getConfigElement() {
    return document.createElement(`${tag}-editor`);
  }
  static getStubConfig(hass) {
    const c = { ...defaults };
    for (const [key, , domain, device] of fields)
      if (["temperature", "humidity", "weather"].includes(key) && !c[key]) {
        const e = Object.values(hass.states).find(
          (x) =>
            x.entity_id.startsWith(`${domain}.`) &&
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
    this.onStorage = () => this.draw();
    window.addEventListener("storage", this.onStorage);
    this.timer = setInterval(() => this.draw(), 60000);
    this.draw();
  }
  disconnectedCallback() {
    clearInterval(this.timer);
    window.removeEventListener("storage", this.onStorage);
  }

  draw() {
    if (!this.isConnected || !this.h || !this.c) return;
    const h = this.h,
      c = this.c,
      lang = languageFor(c, h),
      t = (key) => STRINGS[lang][key] ?? STRINGS.en[key];
    const state = (k) => h.states[c[k]],
      _read = (k) => numeric(state(k)?.state);
    const fmt = (n) =>
      new Intl.NumberFormat(lang, {
        maximumFractionDigits: 1,
      }).format(n);
    let title = c.title || t("home_maintenance"),
      headline = t("data_unavailable"),
      note = t("check_configured_entities"),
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
    const day = (s) => Date.parse(`${s}T00:00:00Z`) / 86400000;
    const devices = Array.isArray(c.items) && c.items.length ? c.items : [{}];
    const items = priority(
      devices.map((device, i) => {
        const r = { ...c, ...device },
          sensor = (k) => h.states[r[k]],
          number = (k) => numeric(sensor(k)?.state);
        const unit = r.remaining
          ? "%"
          : r.usage
            ? r.unit ||
              sensor("usage")?.attributes.unit_of_measurement ||
              t("units")
            : t("days");
        const now = r.usage ? number("usage") : day(date);
        const last = r.usage
          ? number("baseline")
          : day(sensor("last")?.state?.slice(0, 10));
        const x = gauge(r, now, last, number("remaining"));
        const target = r.remaining ? r.reset : r.usage ? r.baseline : r.last;
        const writable = r.remaining
          ? target?.startsWith("button.") || target?.startsWith("input_button.")
          : r.usage
            ? target?.startsWith("input_number.")
            : target?.startsWith("input_datetime.") &&
              sensor("last")?.attributes.has_date;
        return {
          i,
          x,
          r,
          now,
          last,
          target,
          writable,
          name:
            r.name ||
            r.title ||
            r.usage ||
            r.remaining ||
            r.last ||
            t("device"),
          unit,
          interval: r.remaining ? 100 : Number(r.interval),
        };
      }),
    );
    const lead = items[0],
      x = lead?.x;
    if (x) {
      progress = x.progress;
      color = x.left <= 0 ? "#d45c50" : progress >= 0.8 ? "#cb9021" : color;
      headline = x.left <= 0 ? t("service_due") : `${fmt(x.left)} ${lead.unit}`;
      note =
        lead.name +
        " · " +
        (x.left <= 0 ? t("interval_reached") : t("next_service"));
      rows = [
        [t("usage"), `${fmt(x.elapsed)} / ${fmt(lead.interval)} ${lead.unit}`],
        [
          t("due_now"),
          String(items.filter((item) => item.x?.left <= 0).length),
        ],
      ];
    }
    const key =
      "maintenance:v1:" +
      JSON.stringify([
        h.user?.id,
        c.journal || items.map((a) => a.target || a.name).sort(),
      ]);
    let log = [],
      storage = true;
    try {
      log = readJournal(localStorage, key);
    } catch {
      storage = false;
      log = [];
    }
    const money = (n) =>
      Number(n).toLocaleString(lang === "en" ? "en-GB" : lang, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) +
      " " +
      (c.currency || h.config.currency || "EUR");
    const pending = log.filter((row) => row.pending);
    const confirmed = log.filter((row) => !row.pending);
    const spent = annual(confirmed, date.slice(0, 4));
    rows.push([t("year_to_date"), storage ? money(spent) : "—"]);
    if (c.budget != null)
      rows.push([t("budget_left"), storage ? money(c.budget - spent) : "—"]);
    action = items
      .map(
        ({ r, i, name, x, unit, writable, target }) => `<section class="panel">
<div class="line">${equipment(r.kind)}<b>${esc(name)}</b><span>${x ? `${Math.round(x.progress * 100)} %` : "—"}</span></div>
<div class="track"><i style="width:${100 * (x?.progress || 0)}%;background:${x?.left <= 0 ? "#dc2626" : x?.progress >= 0.8 ? "#d97706" : "#369974"}"></i></div>
<div class="line"><span>${!x ? t("missing_or_invalid_reading") : x.left <= 0 ? t("due") : `${t("left") + fmt(x.left)} ${esc(unit)}`}</span><span>${r.reference ? `${esc(r.reference)} · ` : ""}${esc(money(r.cost || 0))}</span></div>
${x && writable && h.states[target] ? `<button data-index="${i}" ${!storage || pending.some((row) => row.target === target) ? "disabled" : ""}>${t("mark_serviced")}</button>` : x ? t("configure_a_helper_or_reset_button") : ""}</section>`,
      )
      .join("");
    action += pending
      .map(
        (
          entry,
        ) => `<section class="panel" role="status"><b>${t("verify_service")}</b>
    <div class="line"><span>${esc(entry.date)} · ${esc(entry.name)}</span><b>${esc(money(entry.cost))}</b></div>
    <div class="minor">${esc(entry.target)}</div>
    <button data-keep="yes" data-record="${esc(entry.id)}">${t("keep_cost")}</button>
    <button data-keep="no" data-record="${esc(entry.id)}">${t("discard_cost")}</button></section>`,
      )
      .join("");
    action += `<details><summary>${t("local_history")} · ${confirmed.length}</summary>${confirmed.map((entry) => `<div class="line"><span>${esc(entry.date)} · ${esc(entry.name)} · ${esc(entry.reference)}</span><b>${esc(money(entry.cost))}</b></div>`).join("")}${log.length ? `<button data-export>${t("export_json")}</button>` : ""}</details>`;
    if (!storage || this.logFailed)
      action += "<footer>" + t("local_log_unavailable") + "</footer>";
    const night =
      h.themes?.darkMode ?? matchMedia("(prefers-color-scheme: dark)").matches;
    const status = x
      ? x.left <= 0
        ? headline
        : progress >= 0.8
          ? t("due_soon")
          : t("on_track")
      : t("unavailable");
    const subtitle = x
      ? x.left <= 0
        ? t("due")
        : `${headline} ${t("left_alt")}`
      : headline;
    const html = `<ha-card style="--c:${x ? color : "var(--secondary-text-color,#808890)"}"><style>${styles()}</style>
    <div class="hdr ${night ? "night" : ""}">${backdrop()}<div class="ground"></div>
    ${artwork(progress)}
    <div class="head"><div class="badge-icon"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22.61,19L13.53,9.91C14.46,7.57 14,4.81 12.09,2.91C9.79,0.61 6.21,0.4 3.66,2.26L7.5,6.11L6.08,7.5L2.25,3.69C0.39,6.23 0.6,9.82 2.9,12.11C4.76,13.97 7.47,14.46 9.79,13.59L18.9,22.7C19.29,23.09 19.92,23.09 20.31,22.7L22.61,20.4C23,20 23,19.39 22.61,19M19.61,20.59L10.15,11.13C9.54,11.58 8.86,11.85 8.15,11.95C6.79,12.15 5.36,11.74 4.32,10.7C3.37,9.76 2.93,8.5 3,7.26L6.09,10.35L10.33,6.11L7.24,3C8.5,2.95 9.73,3.39 10.68,4.33C11.76,5.41 12.17,6.9 11.92,8.29C11.8,9 11.5,9.66 11.04,10.25L20.5,19.7L19.61,20.59Z"/></svg></div>
    <div class="titles"><div class="name" title="${esc(title)}">${esc(title)}</div><div class="sub">${esc(subtitle)}</div><div class="pill">${esc(status)}</div></div></div></div>
    <div class="body">${rows.map(([k, v]) => `<div class="tile">${esc(k)}<b>${esc(v)}</b></div>`).join("")}<footer>${esc(note)}</footer>${action}</div></ha-card>`;
    if (this.previous !== html) {
      rcMorph(this.shadowRoot, html);
      this.previous = html;
    }
    const download = this.shadowRoot.querySelector("[data-export]");
    if (download)
      download.onclick = () => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(
          new Blob([JSON.stringify(log, null, 2)], {
            type: "application/json",
          }),
        );
        link.download = `maintenance-${date}.json`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      };
    for (const button of this.shadowRoot.querySelectorAll("[data-record]")) {
      button.onclick = async () => {
        const keep = button.dataset.keep === "yes";
        if (
          this.busy ||
          !window.confirm(t(keep ? "keep_cost" : "discard_cost") + " ?")
        )
          return;
        this.busy = true;
        try {
          await withJournalLock(key, () =>
            resolveEntry(localStorage, key, button.dataset.record, keep),
          );
          this.logFailed = false;
        } catch {
          this.logFailed = true;
        } finally {
          this.busy = false;
          this.draw();
        }
      };
    }
    for (const button of this.shadowRoot.querySelectorAll("[data-index]"))
      button.onclick = async () => {
        const item = items.find((a) => a.i === Number(button.dataset.index));
        const { target, now, r, name } = item;
        if (
          this.busy ||
          !window.confirm(
            t("record_service_and_update") +
              target +
              " · " +
              money(r.cost || 0) +
              " ?",
          )
        )
          return;
        this.busy = true;
        button.disabled = true;
        let attempted = false,
          acknowledged = false;
        try {
          this.logFailed = false;
          const entry = {
            id:
              Date.now().toString(36) +
              "-" +
              Math.random().toString(36).slice(2),
            date,
            name,
            reference: r.reference || "",
            cost: Number(r.cost) || 0,
            reading: r.usage ? now : null,
            target,
          };

          await withJournalLock(key, () =>
            recordService(localStorage, key, entry, async () => {
              attempted = true;
              if (r.remaining)
                await h.callService(target.split(".")[0], "press", {
                  entity_id: target,
                });
              else if (r.usage)
                await h.callService("input_number", "set_value", {
                  entity_id: target,
                  value: now,
                });
              else
                await h.callService("input_datetime", "set_datetime", {
                  entity_id: target,
                  date,
                });
              acknowledged = true;
            }),
          );
        } catch {
          // A rejected service is represented by the pending row. Failures
          // before dispatch or after acknowledgement are storage failures.
          this.logFailed = !attempted || acknowledged;
        } finally {
          this.busy = false;
          button.disabled = false;
          this.draw();
        }
      };
  }
}
