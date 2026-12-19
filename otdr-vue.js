// Visionneuse de courbe OTDR : zoom, déplacement, curseurs A/B, navigation entre événements, mini-carte.
// Dessin en SVG construit par le DOM (aucun innerHTML), couleurs par variables CSS (mode sombre).
const VUE = { mes: null, a: 0, b: 1, cA: null, cB: null, actif: "A", sel: -1, theo: true, long: NaN, perte: NaN };
const NSV = "http://www.w3.org/2000/svg", GV = { W: 340, H: 250, l: 40, r: 8, h: 26, b: 28 }, COUL_A = "#e08a1e", COUL_B = "#8a5bd8";
const svgEl = (tag, attrs, texte) => { const e = document.createElementNS(NSV, tag); Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v)); if (texte !== undefined) e.textContent = texte; return e; };
const bornerV = (v, a, b) => Math.min(b, Math.max(a, v));
const fmtV = (x, d) => Number.isFinite(x) ? x.toFixed(d) : "–";

// première position dont x >= v (tableau trié)
function rang(X, v) { let a = 0, b = X.length; while (a < b) { const m = (a + b) >> 1; if (X[m] < v) a = m + 1; else b = m; } return a; }
function niveauEn(km) {
  const X = VUE.mes.x, Y = VUE.mes.y, i = rang(X, km);
  if (i <= 0) return Y[0]; if (i >= X.length) return Y[X.length - 1];
  const f = (km - X[i - 1]) / ((X[i] - X[i - 1]) || 1); return Y[i - 1] + f * (Y[i] - Y[i - 1]);
}
// portion visible de la courbe : au plus 2 points par colonne de pixels (minimum et maximum), pour garder les pics
function portion(a, b, colonnes) {
  const X = VUE.mes.x, Y = VUE.mes.y, i0 = Math.max(0, rang(X, a) - 1), i1 = Math.min(X.length - 1, rang(X, b)), n = i1 - i0 + 1, out = [];
  if (n <= colonnes * 2) { for (let i = i0; i <= i1; i++) out.push([X[i], Y[i]]); return out; }
  for (let k = 0; k < colonnes; k++) {
    const s = i0 + Math.floor(k * n / colonnes), e = Math.min(i1 + 1, i0 + Math.floor((k + 1) * n / colonnes));
    let imin = s, imax = s; for (let i = s; i < e; i++) { if (Y[i] < Y[imin]) imin = i; if (Y[i] > Y[imax]) imax = i; }
    const p = imin < imax ? [imin, imax] : imin > imax ? [imax, imin] : [imin];
    p.forEach(i => out.push([X[i], Y[i]]));
  }
  return out;
}
const pasNice = (plage, cible) => { for (const s of [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100]) if (plage / s <= cible) return s; return 200; };
const totalV = () => { const X = VUE.mes.x; return X[X.length - 1] - X[0]; };
function fenetre(a, b) {
  const X = VUE.mes.x, min = Math.min(totalV(), Math.max(totalV() / 2000, 0.005)), mid = (a + b) / 2;
  let w = Math.max(min, Math.min(totalV(), b - a)); a = mid - w / 2; b = mid + w / 2;
  if (a < X[0]) { b += X[0] - a; a = X[0]; } if (b > X[X.length - 1]) { a -= b - X[X.length - 1]; b = X[X.length - 1]; }
  VUE.a = Math.max(a, X[0]); VUE.b = b;
}
function pointSvg(ev, el) { const r = el.getBoundingClientRect(); return [(ev.clientX - r.left) * GV.W / r.width, (ev.clientY - r.top) * (el.viewBox.baseVal.height) / r.height]; }
const kmDe = px => VUE.a + (px - GV.l) / (GV.W - GV.l - GV.r) * (VUE.b - VUE.a);

function textesVue() {
  const set = (id, cle) => { const e = $(id); if (e) e.setAttribute("aria-label", t(cle)); };
  set("vue-prev", "v_prev"); set("vue-next", "v_next"); set("vue-moins", "v_zout"); set("vue-plus", "v_zin"); set("vue-graph", "v_graph_aria");
  $("vue-theo").setAttribute("aria-pressed", String(VUE.theo));
}

function dessinerVue(longueur, perte) {
  const M = MESURE, boite = $("vue");
  const ok = !!(M && M.x && M.x.length > 1);
  boite.classList.toggle("cache", !ok);
  if (!ok) return;
  if (VUE.mes !== M) { VUE.mes = M; VUE.a = M.x[0]; VUE.b = M.x[M.x.length - 1]; VUE.cA = VUE.cB = null; VUE.actif = "A"; VUE.sel = -1; }
  VUE.long = longueur; VUE.perte = perte;
  const i = M.info || {};
  $("vue-nom").textContent = M.nom || "";
  $("vue-marque").textContent = [i.marque, i.modele].filter(Boolean).join(" · ");
  $("vue-marque").classList.toggle("cache", !(i.marque || i.modele));
  $("vue-long").textContent = fmtV(longueur, 4); $("vue-perte").textContent = fmtV(perte, 3); $("vue-orl").textContent = fmtV(M.orl, 3);
  $("vue-chip").textContent = [i.lambda ? i.lambda + " nm" : "", i.impulsion ? i.impulsion + " ns" : ""].filter(Boolean).join(" · ") || M.format;
  textesVue(); rendreVue();
}

function rendreVue() {
  const M = VUE.mes; if (!M) return;
  const { W, H, l, r, h, b } = GV, pw = W - l - r, ph = H - h - b, evts = M.evts || [];
  const pts = portion(VUE.a, VUE.b, Math.round(pw / 1.5));
  const theo = VUE.theo && PROFIL ? PROFIL.pts.filter(q => q[0] >= VUE.a - 0.5 && q[0] <= VUE.b + 0.5) : [];
  let lo = Infinity, hi = -Infinity;
  pts.concat(theo).forEach(q => { if (q[1] < lo) lo = q[1]; if (q[1] > hi) hi = q[1]; });
  if (!(lo < hi)) { lo = -1; hi = 1; }
  const sy = pasNice(hi - lo + 2, 6), top = Math.ceil((hi + 0.5) / sy) * sy, bas = Math.floor((lo - 0.5) / sy) * sy;
  const X = x => l + pw * (x - VUE.a) / (VUE.b - VUE.a), Y = y => h + ph * (top - y) / (top - bas);
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img", class: "vue-svg" });
  // quadrillage et axes
  for (let y = top; y >= bas - 1e-9; y -= sy) svg.append(svgEl("line", { x1: l, x2: W - r, y1: Y(y), y2: Y(y), stroke: "var(--bord)" }), svgEl("text", { x: l - 4, y: Y(y) + 3, "text-anchor": "end", "font-size": 9, fill: "var(--doux)" }, fmtV(y, 1)));
  const sx = pasNice(VUE.b - VUE.a, 6);
  for (let x = Math.ceil(VUE.a / sx) * sx; x <= VUE.b + 1e-9; x += sx) svg.append(svgEl("line", { x1: X(x), x2: X(x), y1: h, y2: h + ph, stroke: "var(--bord)" }), svgEl("text", { x: X(x), y: h + ph + 12, "text-anchor": "middle", "font-size": 9, fill: "var(--doux)" }, fmtV(x, sx < 0.01 ? 3 : sx < 0.1 ? 2 : sx < 1 ? 1 : 0)));
  svg.append(svgEl("text", { x: l + pw / 2, y: H - 4, "text-anchor": "middle", "font-size": 9.5, fill: "var(--doux)" }, "km"), svgEl("text", { x: 8, y: h + ph / 2, "text-anchor": "middle", "font-size": 9.5, fill: "var(--doux)", transform: `rotate(-90 8 ${h + ph / 2})` }, "dB"));
  const fen = svgEl("svg", { x: l, y: h, width: pw, height: ph, viewBox: `${l} ${h} ${pw} ${ph}`, overflow: "hidden" });
  const poly = (liste, coul, extra) => svgEl("polyline", Object.assign({ points: liste.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" "), fill: "none", stroke: coul, "stroke-width": 1.3, "stroke-linejoin": "round" }, extra));
  if (theo.length) fen.append(poly(theo, "var(--accent)", { "stroke-dasharray": "5 3", "stroke-width": 1.6 }));
  fen.append(poly(pts, "var(--trace)"));
  // événements : repères en pointillés et pastilles numérotées
  let dernier = -99;
  evts.forEach((e, k) => {
    if (e.km < VUE.a || e.km > VUE.b) return;
    const x = X(e.km), actifE = k === VUE.sel;
    fen.append(svgEl("line", { x1: x, x2: x, y1: h, y2: actifE ? h + ph : Math.min(h + ph, Y(niveauEn(e.km)) + 8), stroke: actifE ? "var(--accent)" : "var(--doux)", "stroke-dasharray": "3 3", "stroke-width": actifE ? 1.2 : 0.9, opacity: actifE ? 1 : 0.7 }));
  });
  svg.append(fen);
  evts.forEach((e, k) => {
    if (e.km < VUE.a || e.km > VUE.b) return;
    const x = X(e.km), actifE = k === VUE.sel;
    if (!actifE && x - dernier < 15) return; dernier = x;
    const g = svgEl("g", { class: "vue-evt", "data-k": k });
    g.append(svgEl("rect", { x: x - 7, y: 4, width: 14, height: 14, rx: 5, fill: actifE ? "var(--accent)" : "var(--carte)", stroke: actifE ? "var(--accent)" : "var(--doux)" }),
      svgEl("text", { x, y: 14, "text-anchor": "middle", "font-size": 8.5, "font-weight": 700, fill: actifE ? "#fff" : "var(--texte)" }, k + 1));
    svg.append(g);
  });
  // curseurs A et B
  [["A", VUE.cA, COUL_A], ["B", VUE.cB, COUL_B]].forEach(([nom, c, coul]) => {
    if (c == null || c < VUE.a || c > VUE.b) return;
    const x = X(c), y = Y(niveauEn(c));
    svg.append(svgEl("line", { x1: x, x2: x, y1: h, y2: h + ph, stroke: coul, "stroke-width": VUE.actif === nom ? 2 : 1.3 }), svgEl("circle", { cx: x, cy: y, r: 3.5, fill: coul }),
      svgEl("rect", { x: x - 6, y: h + ph - 14, width: 12, height: 14, rx: 3, fill: coul }), svgEl("text", { x, y: h + ph - 4, "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#fff" }, nom));
  });
  $("vue-graph").replaceChildren(svg);

  // mini-carte
  const mw = 340, mh = 38, tot = totalV(), x0 = M.x[0], tr = M.trace;
  let mlo = Infinity, mhi = -Infinity; tr.forEach(q => { if (q[1] < mlo) mlo = q[1]; if (q[1] > mhi) mhi = q[1]; });
  const mx = x => 4 + (mw - 8) * (x - x0) / tot, my = y => 3 + (mh - 6) * (mhi - y) / ((mhi - mlo) || 1);
  const mini = svgEl("svg", { viewBox: `0 0 ${mw} ${mh}`, width: "100%", class: "vue-svg vue-mini-svg" });
  mini.append(svgEl("rect", { x: 0, y: 0, width: mw, height: mh, rx: 6, fill: "var(--fond)", stroke: "var(--bord)" }),
    svgEl("polyline", { points: tr.map(([x, y]) => `${mx(x).toFixed(1)},${my(y).toFixed(1)}`).join(" "), fill: "none", stroke: "var(--trace)", "stroke-width": 1 }),
    svgEl("rect", { x: mx(VUE.a), y: 1, width: Math.max(4, mx(VUE.b) - mx(VUE.a)), height: mh - 2, rx: 4, fill: "var(--accent)", "fill-opacity": 0.18, stroke: "var(--accent)", "stroke-width": 1.5 }));
  $("vue-mini").replaceChildren(mini);

  // barre et pied
  const n = evts.length;
  $("vue-evt-n").textContent = t("v_evt", { n: VUE.sel >= 0 ? VUE.sel + 1 : "–", N: n });
  $("vue-prev").disabled = $("vue-next").disabled = !n;
  const info = $("vue-evinfo");
  if (VUE.sel >= 0 && evts[VUE.sel]) {
    const e = evts[VUE.sel], coupleur = !e.fin && e.perte >= 3;
    const nom = VUE.sel === 0 && e.km < 0.01 ? t("m_depart") : e.fin ? t("ev_fin") : coupleur ? t("m_spl") : e.reflectif ? t("m_ref") : t("m_nonref");
    info.textContent = [`#${VUE.sel + 1}`, nom, `${fmtV(e.km, 4)} km`, e.fin ? "" : `${t("ev_perte")} ${fmtV(e.perte, 3)} dB`, e.reflectif ? `${t("m_refl")} ${fmtV(e.refl, 1)} dB` : "", e.att ? `${t("v_att")} ${fmtV(e.att, 3)} dB/km` : ""].filter(Boolean).join(" · ");
    info.className = "info vue-evinfo" + (estAlerte(e) ? " alerte-txt" : "");
  } else { info.textContent = ""; info.className = "info vue-evinfo cache"; }
  const A = VUE.cA, B = VUE.cB;
  if (document.activeElement !== $("vue-a")) $("vue-a").value = A == null ? "" : A.toFixed(3);
  if (document.activeElement !== $("vue-b")) $("vue-b").value = B == null ? "" : B.toFixed(3);
  $("vue-a").parentNode.classList.toggle("actif", VUE.actif === "A"); $("vue-b").parentNode.classList.toggle("actif", VUE.actif === "B");
  if (A != null && B != null) {
    const dl = Math.abs(B - A), dp = Math.abs(niveauEn(A) - niveauEn(B));
    $("vue-delta").textContent = `ΔL ${fmtV(dl, 4)} km · ΔP ${fmtV(dp, 3)} dB` + (dl > 0 ? ` · ${fmtV(dp / dl, 3)} dB/km` : "");
  } else $("vue-delta").textContent = "";
}

function zoomVue(f, centre) {
  const c = centre ?? (VUE.a + VUE.b) / 2, w = (VUE.b - VUE.a) * f, k = (c - VUE.a) / (VUE.b - VUE.a);
  fenetre(c - w * k, c + w * (1 - k)); rendreVue();
}
function placerCurseur(nom, km) {
  km = bornerV(km, VUE.mes.x[0], VUE.mes.x[VUE.mes.x.length - 1]);
  if (nom === "A") VUE.cA = km; else VUE.cB = km;
  rendreVue();
}
function allerEvenement(k) {
  const evts = VUE.mes?.evts || []; if (!evts.length) return;
  VUE.sel = (k + evts.length) % evts.length; const e = evts[VUE.sel];
  if (e.km < VUE.a || e.km > VUE.b) { const w = VUE.b - VUE.a; fenetre(e.km - w / 2, e.km + w / 2); }
  rendreVue();
}

function brancherVue() {
  const g = $("vue-graph"), mini = $("vue-mini");
  $("vue-plus").onclick = () => zoomVue(0.5); $("vue-moins").onclick = () => zoomVue(2);
  $("vue-ajuster").onclick = () => { fenetre(VUE.mes.x[0], VUE.mes.x[VUE.mes.x.length - 1]); rendreVue(); };
  $("vue-prev").onclick = () => allerEvenement(VUE.sel < 0 ? (VUE.mes.evts.length - 1) : VUE.sel - 1);
  $("vue-next").onclick = () => allerEvenement(VUE.sel < 0 ? 0 : VUE.sel + 1);
  $("vue-theo").onclick = () => { VUE.theo = !VUE.theo; $("vue-theo").setAttribute("aria-pressed", String(VUE.theo)); rendreVue(); };
  [["vue-a", "A"], ["vue-b", "B"]].forEach(([id, nom]) => {
    $(id).onchange = () => { const v = parseFloat(String($(id).value).replace(",", ".")); if (Number.isFinite(v)) { VUE.actif = nom; placerCurseur(nom, v); } };
    $(id).onfocus = () => { VUE.actif = nom; $("vue-a").parentNode.classList.toggle("actif", nom === "A"); $("vue-b").parentNode.classList.toggle("actif", nom === "B"); };
  });
  // souris / doigt sur la courbe : clic = placer un curseur, glisser un curseur = le déplacer, glisser ailleurs = naviguer
  let geste = null;
  g.addEventListener("pointerdown", ev => {
    if (!VUE.mes) return;
    const svg = g.firstChild; if (!svg) return; const [px] = pointSvg(ev, svg), X = km => GV.l + (GV.W - GV.l - GV.r) * (km - VUE.a) / (VUE.b - VUE.a);
    const proche = [["A", VUE.cA], ["B", VUE.cB]].filter(([, c]) => c != null && Math.abs(X(c) - px) < 12).sort((p, q) => Math.abs(X(p[1]) - px) - Math.abs(X(q[1]) - px))[0];
    const evBadge = ev.target.closest && ev.target.closest(".vue-evt");
    geste = { x: ev.clientX, a: VUE.a, b: VUE.b, curseur: proche ? proche[0] : null, bouge: false, badge: evBadge ? Number(evBadge.getAttribute("data-k")) : null };
    g.setPointerCapture?.(ev.pointerId); g.focus({ preventScroll: true });
  });
  g.addEventListener("pointermove", ev => {
    if (!geste) return; const svg = g.firstChild; if (!svg) return;
    if (Math.abs(ev.clientX - geste.x) > 4) geste.bouge = true;
    if (!geste.bouge) return;
    const [px] = pointSvg(ev, svg);
    if (geste.curseur) { VUE.actif = geste.curseur; placerCurseur(geste.curseur, kmDe(px)); }
    else { const kmParPx = (geste.b - geste.a) / (GV.W - GV.l - GV.r) * (svg.getBoundingClientRect().width ? GV.W / svg.getBoundingClientRect().width : 1); fenetre(geste.a - (ev.clientX - geste.x) * kmParPx, geste.b - (ev.clientX - geste.x) * kmParPx); rendreVue(); }
  });
  const fin = ev => {
    if (!geste) return; const gs = geste; geste = null; if (gs.bouge) return;
    if (gs.badge != null) { VUE.sel = gs.badge; rendreVue(); return; }
    const svg = g.firstChild; if (!svg) return; const [px] = pointSvg(ev, svg);
    const km = kmDe(px); if (px < GV.l || px > GV.W - GV.r) return;
    const nom = gs.curseur || VUE.actif; placerCurseur(nom, km); VUE.actif = nom === "A" ? "B" : "A"; rendreVue();
  };
  g.addEventListener("pointerup", fin); g.addEventListener("pointercancel", () => { geste = null; });
  g.addEventListener("wheel", ev => { if (!VUE.mes || !ev.ctrlKey && !ev.shiftKey) return; ev.preventDefault(); const svg = g.firstChild; zoomVue(ev.deltaY < 0 ? 0.7 : 1 / 0.7, kmDe(pointSvg(ev, svg)[0])); }, { passive: false });
  g.addEventListener("keydown", ev => {
    if (!VUE.mes) return; const k = ev.key, w = VUE.b - VUE.a, centre = (VUE.a + VUE.b) / 2;
    if (k === "a" || k === "A") { VUE.actif = "A"; placerCurseur("A", VUE.cA ?? centre); }
    else if (k === "b" || k === "B") { VUE.actif = "B"; placerCurseur("B", VUE.cB ?? centre); }
    else if (k === "ArrowLeft" || k === "ArrowRight") {
      const d = (k === "ArrowLeft" ? -1 : 1) * w / (ev.shiftKey ? 10 : 100), c = VUE.actif === "A" ? VUE.cA : VUE.cB;
      placerCurseur(VUE.actif, (c ?? centre) + d);
    } else if (k === "+" || k === "=") zoomVue(0.5); else if (k === "-") zoomVue(2); else if (k === "Home") { fenetre(VUE.mes.x[0], VUE.mes.x[VUE.mes.x.length - 1]); rendreVue(); }
    else return;
    ev.preventDefault();
  });
  // mini-carte : toucher ou glisser pour déplacer la fenêtre
  let mg = false;
  const deplacer = ev => { const svg = mini.firstChild; if (!svg || !VUE.mes) return; const [px] = pointSvg(ev, svg), tot = totalV(), km = VUE.mes.x[0] + (px - 4) / (340 - 8) * tot, w = VUE.b - VUE.a; fenetre(km - w / 2, km + w / 2); rendreVue(); };
  mini.addEventListener("pointerdown", ev => { mg = true; mini.setPointerCapture?.(ev.pointerId); deplacer(ev); });
  mini.addEventListener("pointermove", ev => { if (mg) deplacer(ev); });
  mini.addEventListener("pointerup", () => { mg = false; }); mini.addEventListener("pointercancel", () => { mg = false; });
}
