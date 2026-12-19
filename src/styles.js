// Option A: illustrated 90px header, tinted tiles and outlined actions.
export const styles = () => `
    :host{display:block;min-width:0}
    ha-card{display:block;overflow:hidden;container-type:inline-size;color:var(--primary-text-color,#212121);background:var(--card-background-color,#fff);border-radius:var(--ha-card-border-radius,12px);--ink:color-mix(in srgb,var(--c) 70%,var(--primary-text-color,#212121));--wash:color-mix(in srgb,var(--c) 15%,var(--card-background-color,#fff));--muted:var(--secondary-text-color,#727272)}
    .hdr{position:relative;height:90px;overflow:hidden;background:linear-gradient(#f5efe3,#e6dccb);--hm-hole:rgba(110,85,60,.16);--hm-tool:rgba(95,110,118,.16);--hm-board:#d8c4a5}
    .night{background:linear-gradient(#262d33,#1b2126);--hm-hole:rgba(0,0,0,.35);--hm-tool:rgba(190,205,215,.08);--hm-board:#2f2a24}
    .bg{position:absolute;left:0;top:0;width:100%;height:83px}
    .ground{position:absolute;inset:auto 0 0;height:7px;background:linear-gradient(#c4925f,#a8784b);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.3)}
    .ground:after{content:"";position:absolute;inset:2px 0 0;background:repeating-linear-gradient(90deg,transparent 0 46px,rgba(90,55,25,.25) 46px 47px)}
    .night .ground{filter:brightness(.55)}
    .scene{position:absolute;width:106px;right:10px;bottom:7px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.14))}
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
    .tile:nth-child(odd):has(+footer),footer,button{grid-column:1/-1}
    footer{font-size:12px;line-height:17px;color:var(--muted);padding-top:2px}
    button{min-height:32px;border:1px solid color-mix(in srgb,var(--c) 75%,transparent);border-radius:18px;background:color-mix(in srgb,var(--c) 9%,transparent);color:var(--ink);font:inherit;font-weight:600;font-size:13px;cursor:pointer}
    button:focus-visible{outline:2px solid var(--primary-color,var(--c));outline-offset:2px}
    @container (min-width:435px){.pill{position:absolute;right:0;top:0;max-width:40%}.name{max-width:60%}}
    @container (max-width:365px){.badge-icon{display:none}.scene{width:86px}.head{right:102px}}
    @container (max-width:280px){.head{right:14px}.scene{opacity:.18}.tile{grid-column:1/-1}}
    @media(prefers-reduced-motion:no-preference){.hm-glint{animation:hm-glint 2s ease-in-out infinite}.hm-due{animation:hm-due 1s ease-in-out infinite}.hm-spin{transform-origin:18px 18px;animation:hm-spin 2s linear infinite}.hm-flame{transform-origin:18px 22px;animation:hm-flame .5s ease-in-out infinite alternate}.hm-wave{animation:hm-wave 1s ease-in-out infinite alternate}.hm-steam{animation:hm-steam 2s ease-out infinite}.hm-led{animation:hm-due 1s ease-in-out infinite}.hm-ring{transform-box:fill-box;transform-origin:center;animation:hm-ring 1s ease-in-out infinite}.hm-alarm{animation:hm-due 1s ease-in-out infinite}.hm-wiggle{transform-origin:33px 72px;animation:hm-wiggle 1s ease-in-out infinite}.hm-hang{transform-box:fill-box;transform-origin:50% 0;animation:hm-hang 4s ease-in-out infinite}.hm-hang.d2{animation-delay:-2s}.hm-cal{transform-origin:15px 3px;animation:hm-hang 4s ease-in-out infinite}@keyframes hm-ring{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}@keyframes hm-wiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-6deg)}75%{transform:rotate(4deg)}}@keyframes hm-hang{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}@keyframes hm-glint{0%,100%{opacity:.22;transform:translateX(-3px)}50%{opacity:.78;transform:translateX(3px)}}@keyframes hm-due{0%,100%{opacity:.45}50%{opacity:1}}@keyframes hm-spin{to{transform:rotate(360deg)}}@keyframes hm-flame{from{transform:scale(.92,.9)}to{transform:scale(1.06,1.12)}}@keyframes hm-wave{from{transform:translateX(-1.5px)}to{transform:translateX(1.5px)}}@keyframes hm-steam{0%{opacity:0;transform:translateY(1.5px)}40%{opacity:.9}100%{opacity:0;transform:translateY(-3px)}}}
    .panel,details{grid-column:1/-1;min-width:0;background:var(--secondary-background-color,rgba(127,127,127,.13));padding:10px 12px;border-radius:10px;font-size:12px;line-height:1.45}
    .line{display:flex;align-items:center;gap:7px;justify-content:space-between;flex-wrap:wrap}
    .line+ .line{margin-top:5px}
    .minor{color:var(--muted);font-size:11px}
    .track{height:6px;border-radius:5px;background:color-mix(in srgb,currentColor 10%,transparent);margin:7px 0;overflow:hidden}
    .track i{display:block;background:var(--c);height:100%;border-radius:5px}
    .panel button,details button{width:100%;margin-top:8px}
    summary{cursor:pointer;font-weight:600}
    .strip{display:flex;height:30px;gap:1px;align-items:end;margin:6px 0 2px}
    .strip i{flex:1;background:var(--c);border-radius:2px 2px 0 0;min-width:0}
    .panel ha-icon{--mdc-icon-size:22px;color:var(--ink)}
    `;
