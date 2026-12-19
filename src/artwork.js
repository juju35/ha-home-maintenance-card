// Header artwork: a workshop toolbox whose gauge fills towards the next service,
// next to a wall calendar that turns amber when the service is near and red when it is due.

// Full-width pegboard wall behind the title, with a few tools hanging on hooks.
export const backdrop = () => `<svg class="bg" aria-hidden="true" viewBox="0 0 600 83" preserveAspectRatio="xMaxYMax slice">
    <defs>
      <pattern id="hm-peg" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.1" fill="var(--hm-hole)"/></pattern>
    </defs>
    <rect width="600" height="83" fill="url(#hm-peg)"/>
    <g fill="var(--hm-tool)" transform="translate(40 26) scale(.85)">
      <!-- hammer -->
      <g class="hm-hang"><rect x="326" y="12" width="20" height="7" rx="1.5"/><rect x="333.5" y="18" width="5" height="30" rx="2.2"/></g>
      <!-- screwdriver -->
      <g class="hm-hang d2"><rect x="367" y="10" width="9" height="16" rx="3.5"/><rect x="370.3" y="25" width="2.4" height="22" rx="1"/></g>
      <!-- open-end wrench -->
      <path d="M409 10a6 6 0 1 0 8 0v5h-8Zm2.2 9h3.6v24h-3.6Zm-2.2 24v5h8v-5a6 6 0 1 1-8 0Z"/>
      <!-- pliers -->
      <g class="hm-hang"><path d="M452 10l3 14h2l3-14-4 2Zm1.5 14-3 22h3l2.5-18 2.5 18h3l-3-22Z"/></g>
    </g>
    <path d="M0 76h600v7H0z" fill="var(--hm-board)"/>
  </svg>`;

export const artwork = (progress) => {
  const p = Math.max(0, Math.min(1, progress));
  const barW = (p * 44).toFixed(1);
  const due = p >= 1;
  const soon = !due && p >= 0.8;
  const mark = due ? "#d45c50" : soon ? "#cb9021" : "#37977d";
  const markShape = due
    ? `<circle class="hm-ring" cx="15" cy="23" r="5" fill="none" stroke="${mark}" stroke-width="1.6"/>`
    : soon
      ? `<circle cx="15" cy="23" r="5" fill="none" stroke="${mark}" stroke-width="1.6" stroke-dasharray="3 2"/>`
      : `<path d="M11.5 23l2.6 2.6 5-5.4" fill="none" stroke="${mark}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  const alarm = due
    ? `<g class="hm-alarm"><circle cx="93" cy="48" r="6" fill="#d45c50" opacity=".25"/><circle cx="93" cy="48" r="3" fill="#ff7a6e"/></g>`
    : `<circle cx="93" cy="48" r="2.6" fill="${soon ? "#f0b44a" : "#69c3a8"}" class="hm-led"/>`;
  return `<svg aria-hidden="true" class="scene" viewBox="0 0 106 80">
    <defs>
      <linearGradient id="hm-box" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a918d"/><stop offset="1" stop-color="#2f6f6c"/></linearGradient>
      <linearGradient id="hm-lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fbcb2"/><stop offset="1" stop-color="#4fa196"/></linearGradient>
    </defs>
    <!-- Wall calendar on a nail -->
    <circle cx="15" cy="3" r="1.2" fill="#6b5a4c"/>
    <path d="M15 3l-9 7M15 3l9 7" stroke="#6b5a4c" stroke-width=".6"/>
    <g class="hm-cal">
      <rect x="4" y="9" width="22" height="24" rx="2" fill="#fffdf7" stroke="#c9bfae" stroke-width=".7"/>
      <path d="M4 11a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v4H4Z" fill="${mark}"/>
      <g fill="#c9bfae"><rect x="7" y="18" width="3" height="2" rx=".5"/><rect x="20" y="18" width="3" height="2" rx=".5"/><rect x="7" y="22" width="3" height="2" rx=".5"/><rect x="20" y="22" width="3" height="2" rx=".5"/><rect x="7" y="26" width="3" height="2" rx=".5"/><rect x="13.5" y="26" width="3" height="2" rx=".5"/><rect x="20" y="26" width="3" height="2" rx=".5"/></g>
      ${markShape}
    </g>
    <!-- Wrench resting against the box -->
    <g class="${due ? "hm-wiggle" : ""}">
      <path d="M33 72l14-30" stroke="#8a99a3" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M44.5 38.5a5 5 0 1 0 6.6 3.2l-3.2 1.6-1.6-3.4Z" fill="#8a99a3"/>
    </g>
    <!-- Toolbox: handle, lid, body, latches and service gauge -->
    <path fill="none" stroke="#56666f" stroke-width="4.4" stroke-linecap="round" d="M57 44v-8q0-4 4-4h20q4 0 4 4v8"/>
    <rect x="62" y="30" width="18" height="5" rx="2" fill="#3e4f59"/>
    <rect x="40" y="42" width="62" height="38" rx="4" fill="url(#hm-box)"/>
    <path fill="url(#hm-lid)" d="M40 55V46q0-4 4-4h54q4 0 4 4v9Z"/>
    <path class="hm-glint" stroke="#fff" stroke-opacity=".4" stroke-width="2.4" stroke-linecap="round" d="M47 45.5h18"/>
    <path stroke="#245956" stroke-width="2.4" d="M40 56h62"/>
    <g fill="#f4c274" stroke="#846842" stroke-width=".8"><rect x="49" y="51" width="8" height="10" rx="1.6"/><rect x="85" y="51" width="8" height="10" rx="1.6"/></g>
    ${alarm}
    <rect x="49" y="68" width="44" height="5.5" rx="2.75" fill="#1f504d"/>
    <rect class="${due ? "hm-due" : ""}" x="49" y="68" width="${barW}" height="5.5" rx="2.75" fill="${due ? "#ff9d8f" : soon ? "#ffd27a" : "#ffe2a1"}"/>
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
