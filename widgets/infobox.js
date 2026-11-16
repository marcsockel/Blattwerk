// Widget: Infobox
// Symbol: eines der Zeichenebenen-Symbole (LW_SYMBOLE, leinwand.js) – ragt links oder rechts
// leicht über den oberen Rand; der Text weicht ihm aus. Ältere Blätter: Emoji (d.icon) bleibt.
const IB_SYM_GROESSE = { klein: 32, mittel: 44, gross: 58 };
const INFOBOX_ICONS = [
  { value: "",   label: "Keins" },
  { value: "❓", label: "❓ Fragezeichen" },
  { value: "❗", label: "❗ Ausrufezeichen" },
  { value: "🔍", label: "🔍 Lupe" },
  { value: "💡", label: "💡 Glühbirne" },
  { value: "⭐", label: "⭐ Stern" },
];

WIDGETS.push({
  meta: { type:"infobox", label:"Infobox", desc:"Textfeld mit Rahmen", icon:"▭", category:"allgemein" },

  createData: id => ({
    id, type:"infobox",
    html:"Hier steht ein wichtiger Hinweis.",
    icon:"",
    iconPos:"left",
    symbol:"fragezeichen", symbolGroesse:"mittel",   // Start: mittleres Symbol links
    font:"inherit",
    fontSize:20,
    align:"left",
    border:"thick",
    bgColor:"#fef9c3",                               // leichtes Gelb
    textColor:"#333",
  }),

  render: d => {
    const font     = d.font    || "inherit";
    const icon     = d.icon    || "";
    const iconPos  = d.iconPos || "left";
    const txtCol   = d.textColor || "#333";
    const fontSize = d.fontSize || 13;
    const align    = d.align || "left";
    const html    = d.html    || esc(d.text||'');
    const iconHtml = icon
      ? `<span style="font-size:22px;line-height:1;flex-shrink:0;${iconPos==='right'?'margin-left:10px;':'margin-right:10px;'}">${icon}</span>`
      : "";
    // Symbol aus der Zeichenebene (assets/symbole): ragt links/rechts leicht über den oberen Rand
    if (d.symbol && typeof lwSymbolSrc === 'function') {
      const sz  = IB_SYM_GROESSE[d.symbolGroesse] || IB_SYM_GROESSE.mittel;
      const pad = d.flush ? 0 : 7;
      const bw  = { dashed: 1.5, thin: 1, medium: 2, thick: 3 }[typeof frameBorder === 'function' ? frameBorder(d) : ''] || 0;
      const top = -(pad + bw) - Math.round(sz * 0.45);
      const seite = iconPos === 'right' ? 'right:4px;' : 'left:4px;';
      // Klick aufs Symbol (Widget gewählt) → Drehgriff wie in der Zeichenebene; Position bleibt fest
      const dreh = _ibDreh === d.id && d.id === selId && !_solutionsMode;
      if (_ibDreh === d.id && !dreh) _ibDreh = null;
      const rot = d.symbolRot || 0;
      const griff = dreh ? `<span class="lw-ui" style="position:absolute;inset:-3px;border:1.5px dashed #3b6fd4;border-radius:4px;pointer-events:none;"></span>
          <span class="lw-ui" style="position:absolute;left:50%;top:-20px;width:1.5px;height:17px;margin-left:-0.75px;background:#3b6fd4;pointer-events:none;"></span>
          <span class="lw-ui" title="Drehen (Shift = 15°-Schritte)" onpointerdown="ibDrehStart(event,${d.id})" onclick="event.stopPropagation()"
            style="position:absolute;left:50%;top:-31px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#fff;
                   border:2px solid #3b6fd4;box-sizing:border-box;cursor:grab;touch-action:none;pointer-events:auto;"></span>` : '';
      const sym = `<span data-ib-sym="${d.id}" onpointerdown="ibSymKlick(${d.id})" title="Klicken zum Drehen" style="position:absolute;top:${top}px;${seite}width:${sz}px;height:${sz}px;`
        + `display:flex;align-items:center;justify-content:center;">${griff}`
        + `<img draggable="false" ${rot ? `data-rot="${rot}" ` : ''}src="${d.symbolGrau && typeof lwSymbolSrcSw === 'function' ? lwSymbolSrcSw(d.symbol) : lwSymbolSrc(d.symbol)}" alt="" style="max-width:100%;max-height:100%;object-fit:contain;pointer-events:none;${rot ? `transform:rotate(${rot}deg);` : ''}"></span>`;
      const platz = sz + 10;   // Text weicht dem Symbol aus
      const text = `<div class="infobox-text" style="font-size:${fontSize}px;line-height:1.6;font-family:${font};color:${txtCol};text-align:${align};`
        + `${iconPos === 'right' ? `padding-right:${platz}px;` : `padding-left:${platz}px;`}min-height:${Math.round(sz * 0.6)}px;">${html}</div>`;
      // ib-sym-<größe>: CSS (index.html) gibt dem Widget oben so viel Abstand, dass das Symbol nicht ins Widget darüber ragt
      return `<div class="ib-sym-${IB_SYM_GROESSE[d.symbolGroesse] ? d.symbolGroesse : 'mittel'}" style="position:relative;">${sym}${text}</div>`;
    }
    const content = `<div class="infobox-text" style="font-size:${fontSize}px;line-height:1.6;font-family:${font};color:${txtCol};flex:1;text-align:${align};">${html}</div>`;
    const inner = iconPos === 'right' ? `${content}${iconHtml}` : `${iconHtml}${content}`;
    return `<div style="display:flex;align-items:flex-start;">${inner}</div>`;
  },

  renderProps: d => {
    const font     = d.font    || "inherit";
    const icon     = d.icon    || "";
    const iconPos  = d.iconPos || "left";
    const txtCol   = d.textColor || "#333";
    const fontSize = d.fontSize || 13;
    const html    = d.html    || esc(d.text||'');

    const sizeInput = `<input type="number" min="8" max="36" value="${fontSize}"
      onclick="event.stopPropagation()"
      onchange="upd(${d.id},'fontSize',+this.value)"
      style="width:46px;padding:3px 5px;border:1.5px solid #ddd;border-radius:4px;
             font-family:inherit;font-size:12px;text-align:center;">`;

    const fontOptions = GAP_FONTS.map(f =>
      `<option value="${f.value}" ${font===f.value?"selected":""}>${f.label}</option>`
    ).join("");
    const iconOptions = INFOBOX_ICONS.map(i =>
      `<option value="${i.value}" ${icon===i.value?"selected":""}>${i.label}</option>`
    ).join("");
    const toggleBtn = (label, active, onclick) =>
      `<button onclick="event.stopPropagation();${onclick}"
        style="flex:1;padding:5px 4px;border-radius:4px;border:1.5px solid ${active?'#a6e3a1':'#ddd'};
               background:${active?'#e8fdf0':'#fff'};font-family:inherit;font-size:11px;
               font-weight:700;cursor:pointer;color:${active?'#1e1e2e':'#999'};">${label}</button>`;

    return `<div class="prow"><label>Text</label></div>` +
      makeRichEditorBox(d.id, 'html', html, font, sizeInput, fontOptions) +
      alignToggle(d.id, d.align) +
      ibSymbolBlock(d) +
      ((icon || d.symbol) ? `<div class="prow"><label>Position</label>
        <div style="display:flex;gap:4px;">
          ${toggleBtn("Links",  iconPos==="left",  `upd(${d.id},'iconPos','left')`)}
          ${toggleBtn("Rechts", iconPos==="right", `upd(${d.id},'iconPos','right')`)}
        </div></div>` : "") +
      `<div class="prow"><label>Hintergrund</label><div style="display:flex;gap:8px;">
          <input type="color" value="${d.bgColor || '#ffffff'}" onclick="event.stopPropagation()" onchange="upd(${d.id},'bgColor',this.value)"
            style="width:36px;height:26px;padding:0;border:1.5px solid #ddd;border-radius:4px;cursor:pointer;background:#fff;flex:0 0 auto;${d.bgColor ? '' : 'opacity:.45;'}">
          <span style="font-size:11px;color:#888;font-family:monospace;align-self:center;">${d.bgColor || 'keine'}</span>
          <button onclick="event.stopPropagation();upd(${d.id},'bgColor','')"
            style="margin-left:auto;padding:4px 10px;border-radius:4px;border:1.5px solid ${d.bgColor ? '#ddd' : '#89b4fa'};background:${d.bgColor ? '#fff' : '#e8f0ff'};
                   font-family:inherit;font-size:11px;font-weight:700;cursor:pointer;color:${d.bgColor ? '#999' : '#1e1e2e'};">Keine</button>
        </div></div>
      <div class="prow"><label>Schriftfarbe</label>
        <div style="display:flex;gap:4px;">
          ${toggleBtn("Schwarz", txtCol!=="#ffffff", `upd(${d.id},'textColor','#333')`)}
          ${toggleBtn("Weiß",    txtCol==="#ffffff", `upd(${d.id},'textColor','#ffffff')`)}
        </div></div>`;
  },
});

// Symbol-Auswahl in den Eigenschaften (gleiche Symbole wie in der Zeichenebene)
function ibSymbolBlock(d) {
  if (typeof LW_SYMBOLE === 'undefined') return pr("Symbol", `<select onchange="upd(${d.id},'icon',this.value)">${INFOBOX_ICONS.map(i => `<option value="${i.value}" ${d.icon === i.value ? 'selected' : ''}>${i.label}</option>`).join('')}</select>`);
  const g = d.symbolGroesse || 'mittel';
  const knopf = (label, on, js) => `<button onclick="event.stopPropagation();${js}"
      style="flex:1;padding:5px 4px;border-radius:4px;border:1.5px solid ${on ? '#89b4fa' : '#ddd'};background:${on ? '#e8f0ff' : '#fff'};
             font-family:inherit;font-size:11px;font-weight:700;cursor:pointer;color:${on ? '#1e1e2e' : '#999'};">${label}</button>`;
  const aktuell = d.symbol
    ? `<img src="${d.symbolGrau && typeof lwSymbolSrcSw === 'function' ? lwSymbolSrcSw(d.symbol) : lwSymbolSrc(d.symbol)}" style="width:34px;height:34px;object-fit:contain;">`
    : d.icon ? `<span style="font-size:24px;">${d.icon}</span>` : `<span style="color:#aaa;font-size:12px;">Kein Symbol</span>`;
  const grid = `<div style="display:flex;gap:4px;">
      <input type="search" placeholder="Symbol suchen …" onclick="event.stopPropagation()" oninput="lwSymbolFilter(this.value)"
        style="flex:1;min-width:0;box-sizing:border-box;padding:5px 8px;border:1.5px solid #ddd;border-radius:5px;font-family:inherit;font-size:12px;">
    </div>
    <div style="margin-top:4px;max-height:300px;overflow-y:auto;border:1.5px solid #e5e5e5;border-radius:6px;padding:5px 6px;background:#fafafa;">
    ${LW_SYMBOL_GRUPPEN.map((gr, gi) => `<div class="lw-symgrp">
      <div style="font-size:10px;font-weight:800;color:#888;text-transform:uppercase;letter-spacing:.4px;margin:6px 0 4px;">${gr}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:4px;">
      ${LW_SYMBOLE.filter(x => x[3] === gi).map(([n, t]) => `<button title="${t}" onclick="event.stopPropagation();ibSymbolSetzen(${d.id},'${n}')"
        style="aspect-ratio:1;border:1.5px solid ${d.symbol === n ? '#3b6fd4' : '#e5e5e5'};border-radius:5px;background:#fff;cursor:pointer;padding:3px;">
        <img src="${d.symbolGrau && typeof lwSymbolSrcSw === 'function' ? lwSymbolSrcSw(n) : lwSymbolSrc(n)}" alt="${t}" loading="lazy" style="width:100%;height:100%;object-fit:contain;pointer-events:none;"></button>`).join('')}
      </div></div>`).join('')}
    </div>`;
  return `<div class="prow"><label>Symbol</label>
      <div style="display:flex;align-items:center;gap:8px;">
        <div style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:1.5px solid #e5e5e5;border-radius:6px;background:#fff;">${aktuell}</div>
        ${(d.symbol || d.icon) ? knopf('✕ Entfernen', false, `ibSymbolSetzen(${d.id},'')`) : ''}
        ${d.symbol ? knopf('◐ S/W', !!d.symbolGrau, `upd(${d.id},'symbolGrau',${!d.symbolGrau})`) : ''}
      </div></div>`
    + (d.symbol ? `<div class="prow"><label>Symbolgröße</label><div style="display:flex;gap:4px;">
        ${knopf('Klein', g === 'klein', `upd(${d.id},'symbolGroesse','klein')`)}${knopf('Mittel', g === 'mittel', `upd(${d.id},'symbolGroesse','mittel')`)}${knopf('Groß', g === 'gross', `upd(${d.id},'symbolGroesse','gross')`)}
      </div></div>` : '')
    + (d.symbol ? `<div class="prow"><label>Drehung (°)</label><div style="display:flex;gap:4px;">
        <input type="number" min="-180" max="180" step="5" value="${Math.round(d.symbolRot || 0)}" onclick="event.stopPropagation()"
          onchange="upd(${d.id},'symbolRot',((+this.value % 360) + 540) % 360 - 180)" style="flex:1;">
        ${knopf('↺ 0°', false, `upd(${d.id},'symbolRot',0)`)}
      </div><div style="font-size:10px;color:#aaa;margin-top:3px;line-height:1.4;">Oder im Blatt aufs Symbol klicken und am blauen Punkt drehen.</div></div>` : '')
    + propFold('ib-symbole', 'Symbol auswählen', grid, !d.symbol);
}
function ibSymbolSetzen(id, name) {
  const w = widgets.find(x => x.id === id); if (!w) return;
  saveHistory();
  w.symbol = name || '';
  w.icon = '';                 // altes Emoji-Symbol wird ersetzt
  render(); renderProps(id);
}

// ── Symbol im Blatt drehen (Griff wie in der Zeichenebene; die Position bleibt fest) ──
let _ibDreh = null;          // Widget-ID, deren Symbol gerade den Drehgriff zeigt
function ibSymKlick(id) { _ibDreh = id; }   // der Klick läuft weiter → sel(id) zeichnet neu, jetzt mit Griff
function ibDrehStart(e, id) {
  e.preventDefault(); e.stopPropagation();
  const w = widgets.find(x => x.id === id);
  const box = document.querySelector(`.wwrap:not(.wrep)[data-id="${id}"] [data-ib-sym="${id}"]`);
  const img = box && box.querySelector('img'); if (!w || !img) return;
  const b = box.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
  const alt = w.symbolRot || 0; let neu = alt, gesichert = false;
  const move = ev => {
    let a = Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI + 90;
    if (ev.shiftKey) a = Math.round(a / 15) * 15;
    else { const r90 = Math.round(a / 90) * 90; if (Math.abs(a - r90) < 5) a = r90; }   // gerade rastet ein
    neu = ((Math.round(a) % 360) + 540) % 360 - 180; if (neu === -180) neu = 180;
    img.style.transform = neu ? `rotate(${neu}deg)` : '';
  };
  const up = () => {
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up);
    // Der Klick nach dem Loslassen (oft neben dem Widget) soll die Auswahl nicht aufheben
    const schluck = ev => { ev.stopPropagation(); ev.preventDefault(); };
    document.addEventListener('click', schluck, { capture: true, once: true });
    setTimeout(() => document.removeEventListener('click', schluck, { capture: true }), 0);
    if (neu === alt) return;
    if (!gesichert) { saveHistory(); gesichert = true; }
    w.symbolRot = neu;
    if (typeof repSync === 'function') repSync(w);
    if (typeof scheduleDraftSave === 'function') scheduleDraftSave();
    renderProps(id);
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up);
}
