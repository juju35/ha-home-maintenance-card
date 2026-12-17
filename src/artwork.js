export const artwork = (progress) => {
  const barW = (Math.max(0, Math.min(1, progress)) * 68).toFixed(1);
  return `<svg aria-hidden="true" class="scene" viewBox="0 0 106 80">
    <path fill="none" stroke="#61747d" stroke-width="6" d="M33 35V22q0-5 5-5h30q5 0 5 5v13"/>
    <rect x="38" y="13" width="30" height="8" rx="3" fill="#435561"/>
    <rect x="6" y="30" width="94" height="49" rx="5" fill="#387a78"/>
    <path fill="#59a9a0" d="M6 48V35q0-5 5-5h84q5 0 5 5v13Z"/>
    <path class="hm-glint" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" d="M16 34h26"/>
    <path stroke="#255956" stroke-width="3" d="M6 49h94"/>
    <g fill="#f4c274" stroke="#846842">
      <rect x="19" y="42" width="11" height="15" rx="2"/>
      <rect x="76" y="42" width="11" height="15" rx="2"/>
    </g>
    <rect x="19" y="65" width="68" height="6" rx="3" fill="#245d5a"/>
    <rect class="${progress >= 0.85 ? "hm-due" : ""}" x="19" y="65" width="${barW}" height="6" rx="3" fill="#ffe2a1"/>
  </svg>`;
};

export function equipment(kind) {
  const shapes = {
    ventilation:
      '<rect x="3" y="3" width="30" height="30" rx="6"/><circle cx="18" cy="18" r="12" fill="#b9dddc"/><path class="hm-spin" fill="#40857e" d="M18 18Q6 16 15 9Q22 6 18 18Q20 6 27 15Q30 22 18 18Q30 20 21 27Q14 30 18 18Q16 30 9 21Q6 14 18 18"/>',
    ac: '<rect x="1" y="6" width="34" height="17" rx="4"/><path class="hm-wave" d="M4 19h28M6 22h24M11 25q0 5-4 5m11-5v7m7-7q0 5 4 5" fill="none"/><circle class="hm-led" cx="28" cy="12" r="2" fill="#59b9ad"/>',
    pellet:
      '<rect x="6" y="2" width="24" height="32" rx="4" fill="#546774"/><rect x="9" y="6" width="18" height="18" rx="2" fill="#283e49"/><path class="hm-flame" fill="#f3a448" stroke="none" d="M17 7Q29 23 18 22Q9 21 14 13Q18 20 17 7"/><path stroke="white" d="M12 29h12"/>',
    softener:
      '<rect x="9" y="2" width="18" height="32" rx="5"/><path class="hm-wave" fill="#77c2cc" d="M9 13h18v16q0 5-5 5h-8q-5 0-5-5Z"/><rect x="13" y="5" width="10" height="4" rx="1" fill="#50817d"/><path d="M14 25h8m-8 4h8"/>',
    vacuum:
      '<circle cx="18" cy="18" r="15"/><circle class="hm-led" cx="18" cy="12" r="5" fill="#86c6bc"/><path fill="none" d="M6 22q12 13 24 0M16 21h4"/>',
    purifier:
      '<rect x="7" y="2" width="22" height="32" rx="6"/><path class="hm-wave" d="M11 9h14m-14 4h14m-14 4h14m-14 4h14"/><circle class="hm-led" cx="18" cy="28" r="2" fill="#69beb1"/>',
    coffee:
      '<path d="M5 33V4h26v11H12v14h19v4Z" fill="#b6cecc"/><path d="M15 20h12q0 10-6 10t-6-10M27 21q7 1 0 5" fill="none"/><path class="hm-steam" d="M21 14v3" fill="none"/><circle class="hm-led" cx="24" cy="9" r="2" fill="#f2bc64"/>',
    osmosis:
      '<path d="M2 5h32v5H2Z"/><rect x="4" y="10" width="8" height="22" rx="3" fill="#88c6e4"/><rect class="hm-led" x="14" y="10" width="8" height="22" rx="3"/><rect x="24" y="10" width="8" height="22" rx="3" fill="#6fb8ac"/>',
    pool: '<path d="M9 25V8q0-6 5-4m6 22V8q0-6 5-4M9 12h11M9 18h11" fill="none"/><path class="hm-wave" fill="#84c9e6" d="M2 24q4-4 8 0t8 0t8 0t8 0v6q-4 4-8 0t-8 0t-8 0t-8 0Z"/>',
  };
  return `<svg width="35" height="35" viewBox="0 0 36 36" aria-hidden="true" fill="#eef5f4" stroke="#497079" stroke-width="1.5" stroke-linecap="round">${Object.hasOwn(shapes, kind) ? shapes[kind] : shapes.ventilation}</svg>`;
}
