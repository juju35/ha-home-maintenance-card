import { pickerDefine } from "./card-picker.js";
import { Card } from "./cards.js";
import { tag, VERSION } from "./core.js";
import { Editor } from "./visual-editors.js";
if (!customElements.get(tag)) {
  pickerDefine(`${tag}-editor`, Editor);
  pickerDefine(tag, Card);
  (window.customCards ??= []).push({
    type: tag,
    name: "Home Maintenance",
    description:
      "Track service intervals in days or cumulative usage and record completed maintenance.",
    preview: true, documentationURL: "https://github.com/juju35/ha-home-maintenance-card",
  });
}

console.info(`%c ${tag.toUpperCase()} %c v${VERSION} `, "background:#0284c7;color:white;font-weight:700","color:#0284c7;background:white");
