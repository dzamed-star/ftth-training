// Lecture d'une mesure OTDR (SOR Telcordia SR-4731 v2, CSV/TXT) et comparaison au budget optique calculé.
// Tout se passe dans le navigateur : le fichier n'est jamais envoyé.
const C_KM_S = 299792.458; // vitesse de la lumière dans le vide (km/s)
const SEUIL_PERTE = 0.5, SEUIL_REFL = -35, MARGE = 3;

// Seuils autorisés à l'ONT (dBm) selon la classe de SFP et la distance d du logement le plus éloigné.
// bandes : [distance maximale (km), seuil (dBm)] ; tx : puissance d'émission OLT par défaut (dBm), à confirmer avec la fiche du module.
const SFP = {
  "B+": { nom: "B+", tx: 1.5, bandes: [[5, -24], [8, -25]] },
  "C+": { nom: "C+", tx: 3, bandes: [[10, -24], [12, -25]] },
  "D":  { nom: "D (C++)", tx: 5, bandes: [[15, -23]] }
};
const SFP_PLAGE = { "B+": [0, 8], "C+": [8, 12], "D": [12, 15] };
function regleSfp() {
  const classe = $("c-sfp").value, d = Math.max(0, Number($("c-km").value) || 0), bandes = SFP[classe].bandes;
  let i = bandes.findIndex(b => d <= b[0]); const hors = i < 0; if (hors) i = bandes.length - 1;
  const [min, max] = SFP_PLAGE[classe], txSaisi = parseFloat(String($("c-tx").value).replace(",", "."));
  const tx = Number.isFinite(txSaisi) ? txSaisi : SFP[classe].tx, seuil = bandes[i][1];
  return { classe, d, i, hors, sous: min > 0 && d <= min, min, max, tx, seuil, budget: tx - seuil, reco: d <= 8 ? "B+" : d <= 12 ? "C+" : d <= 15 ? "D" : null,
    plage: i === 0 ? `d ≤ ${bandes[0][0]} km` : `${bandes[i - 1][0]} < d ≤ ${bandes[i][0]} km` };
}
const budgetMax = () => regleSfp().budget;

function majSfp() {
  const r = regleSfp(), nombre = x => String(+x.toFixed(2));
  const p = (txt, cls) => creer("p", txt, cls);
  const reco = r.reco ? SFP[r.reco].nom : "";
  const lignes = [p(t("sfp_seuil", { seuil: r.seuil, classe: SFP[r.classe].nom, plage: r.plage }), "sfp-l"),
    p(t("sfp_budget", { tx: nombre(r.tx), seuil: r.seuil, max: nombre(r.budget) }), "sfp-l gras")];
  const bornes = { classe: SFP[r.classe].nom, d: nombre(r.d), min: r.min, max: r.max, reco };
  if (r.hors && !r.reco) lignes.push(p(t("sfp_hors_max", bornes), "sfp-warn"));
  else if (r.hors) lignes.push(p(t("sfp_hors", bornes), "sfp-warn"));
  else if (r.sous) lignes.push(p(t("sfp_sous", bornes), "sfp-warn"));
  $("sfp-info").replaceChildren(...lignes);
  const h = document.createElement("tr");
  [t("sfp_c"), t("sfp_d"), t("sfp_s")].forEach(x => h.append(creer("th", x)));
  const rows = [];
  Object.values(SFP).forEach(c => c.bandes.forEach(([dm, s], k) => { const tr = document.createElement("tr"); tr.append(creer("td", `Class ${c.nom}`), creer("td", k === 0 ? `d ≤ ${dm} km` : `${c.bandes[k - 1][0]} < d ≤ ${dm} km`), creer("td", `${s} dBm`)); rows.push(tr); }));
  $("sfp-table").replaceChildren(h, ...rows);
}
let MESURE = null; // { nom, info, trace:[[km,dB]], evts:[{km,reflectif,perte,refl,fin}], perte, longueur, estime }
let PROFIL = null; // profil calculé : { pts:[[km,dB]], total }

const COULEURS_INDICE = ["#c0392b", "#d9531e", "#e08a1e", "#b99a00", "#5aa83a", "#1a8d4a"];
const estAlerte = e => !e.fin && e.perte < 3 && (e.perte > SEUIL_PERTE || (e.reflectif && e.refl > SEUIL_REFL));
// Indice d'acceptation de 0 à 5 : perte mesurée comparée au budget souhaité (calculé) et au budget maximal
function indiceAcceptation(perte, T, alertes, BM) {
  let i = perte > BM ? 0 : perte <= T ? 5 : perte <= T + 1 ? 4 : perte <= T + 2 ? 3 : perte <= T + MARGE ? 2 : 1;
  if (alertes > 0 && i > 4) i = 4;
  return i;
}

const mediane = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : NaN; };

// ---------- SOR ----------
function lireSOR(buf) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf);
  let p = 0;
  const cstr = () => { let s = ""; while (p < u8.length && u8[p] !== 0) s += String.fromCharCode(u8[p++]); p++; return s; };
  const fixe = n => { let s = ""; for (let i = 0; i < n; i++) s += String.fromCharCode(u8[p++]); return s; };
  const u16 = () => { const v = dv.getUint16(p, true); p += 2; return v; };
  const i16 = () => { const v = dv.getInt16(p, true); p += 2; return v; };
  const u32 = () => { const v = dv.getUint32(p, true); p += 4; return v; };
  const i32 = () => { const v = dv.getInt32(p, true); p += 4; return v; };

  if (u8.length < 20 || fixe(3) !== "Map" || u8[3] !== 0) throw new Error("sor");
  p = 4; u16();
  const tailleMap = u32(), nBlocs = u16() - 1;
  const blocs = {}; let debut = tailleMap;
  for (let i = 0; i < nBlocs; i++) { const nom = cstr(), ver = u16(), taille = u32(); blocs[nom] = { debut, taille, ver }; debut += taille; }
  const aller = nom => { const b = blocs[nom]; if (!b || b.debut >= u8.length) return false; p = b.debut; cstr(); return true; };
  const essai = f => { try { return f(); } catch (e) { return null; } };

  // Paramètres fixes : longueur d'onde, durée d'impulsion, indice de groupe
  if (!aller("FxdParams")) throw new Error("sor");
  const fx = {};
  fx.date = u32(); fx.unite = fixe(2); fx.lambda = u16() / 10; p += 8;
  const nPW = u16(); fx.pw = []; fx.esp = []; fx.npts = [];
  for (let i = 0; i < nPW; i++) fx.pw.push(u16());
  for (let i = 0; i < nPW; i++) fx.esp.push(u32());
  for (let i = 0; i < nPW; i++) fx.npts.push(u32());
  fx.ior = u32() / 100000;
  if (!(fx.ior > 1 && fx.ior < 2)) fx.ior = 1.4682;

  const info = { lambda: fx.lambda, impulsion: fx.pw[0], date: fx.date ? new Date(fx.date * 1000) : null };
  if (aller("SupParams")) essai(() => { info.fabricant = cstr(); info.modele = cstr(); });
  if (aller("GenParams")) essai(() => { fixe(2); info.cable = cstr(); info.fibre = cstr(); });

  // Courbe
  if (!aller("DataPts")) throw new Error("sor");
  u32(); u16();
  const n = u32(), sf = u16();
  if (!n || n > 2e6 || p + 2 * n > u8.length) throw new Error("sor"); // plafond contre les fichiers piégés
  const brut = new Array(n);
  for (let i = 0; i < n; i++) brut[i] = u16();
  const k = sf * 1e-6; // dB par unité

  // Événements
  const evts = []; let perteFichier = NaN;
  if (aller("KeyEvents")) essai(() => {
    const ne = Math.min(u16(), 2000);
    for (let i = 0; i < ne; i++) {
      u16(); const t1 = u32(); i16(); const spl = i16() / 1000, refl = i32() / 1000, type = fixe(8);
      u32(); u32(); u32(); u32(); const pic = u32(); cstr();
      evts.push({ km: t1 * 1e-10 * C_KM_S / fx.ior, pic, reflectif: type[0] !== "0", perte: spl, refl });
    }
    perteFichier = i32() / 1000;
  });
  if (evts.length) evts[evts.length - 1].fin = true;

  // Pas d'échantillonnage : déduit des positions des événements (indice du pic ↔ distance)
  let dx = NaN, x0 = 0;
  const pairs = evts.filter(e => e.pic > 0 || e.km === 0);
  if (pairs.length >= 2 && pairs[pairs.length - 1].pic !== pairs[0].pic) {
    const a = pairs[0], b = pairs[pairs.length - 1];
    dx = (b.km - a.km) / (b.pic - a.pic); x0 = a.km - dx * a.pic;
  }
  if (!(dx > 1e-5 && dx < 0.1)) {
    // à défaut : pas indiqué dans l'en-tête (secours, plusieurs conventions d'unité possibles)
    const dernier = evts.length ? evts[evts.length - 1].km : 0, base = fx.esp[0] * 1e-10 * C_KM_S / fx.ior / 2;
    dx = NaN; x0 = 0;
    for (const f of [1, 0.1, 2, 0.5, 10, 0.2, 5]) {
      const long = n * base * f;
      if (long >= dernier * 0.98 && long <= Math.max(dernier * 6, 3) && long < 400) { dx = base * f; break; }
    }
    if (!(dx > 0)) dx = Math.max(dernier * 1.2, 1) / n;
  }

  // Niveau : le sens de l'échelle varie selon les appareils, on garde celui qui descend avec la distance
  const lissage = (v, a, b) => mediane(v.slice(Math.floor(a * n), Math.max(Math.floor(a * n) + 1, Math.floor(b * n))));
  const signe = lissage(brut, 0.02, 0.05) > lissage(brut, 0.6, 0.65) ? 1 : -1;
  const y = brut.map(v => signe * v * k);
  const longueur = evts.length ? evts[evts.length - 1].km : n * dx;
  const iDeb = Math.min(n - 1, Math.max(0, Math.round((longueur * 0.03 - x0) / dx)));
  const ref = mediane(y.slice(iDeb, Math.min(n, iDeb + Math.max(3, Math.round(longueur * 0.02 / dx)))));
  const trace = decimer(y.map((v, i) => [x0 + i * dx, v - ref]), 700);

  const res = { info, trace, evts, longueur, perte: perteFichier, estime: false, format: "SOR" };
  if (!(res.perte > 0 && res.perte < 100)) { const e = estimer(trace); res.perte = e.perte; res.estime = true; if (!(longueur > 0)) res.longueur = e.longueur; }
  if (!(res.longueur > 0)) res.longueur = n * dx;
  return res;
}

function decimer(pts, max) {
  if (pts.length <= max) return pts;
  const pas = pts.length / max, out = [];
  for (let i = 0; i < max; i++) { const a = Math.floor(i * pas), b = Math.floor((i + 1) * pas); const seg = pts.slice(a, b); out.push([seg[0][0], seg.reduce((s, q) => s + q[1], 0) / seg.length]); }
  return out;
}

// Estime longueur et perte totale à partir d'une courbe seule (CSV) : la chute brutale vers le bruit marque la fin de fibre
function estimer(pts) {
  const n = pts.length; if (n < 20) return { perte: NaN, longueur: NaN, debut: 0 };
  const w = Math.max(1, Math.floor(n / 300)), s = pts.map((_, i) => mediane(pts.slice(Math.max(0, i - w), i + w + 1).map(q => q[1])));
  const km = (pts[n - 1][0] - pts[0][0]) / (n - 1); // km par échantillon
  const bruit = mediane(s.slice(Math.floor(n * 0.95)));
  let i0 = n - 1;
  for (let i = Math.floor(n * 0.08); i < n; i++) if (s[i] - bruit < 3) { i0 = i; break; }
  let fin = i0;
  while (fin > 1 && (s[fin - 1] - s[fin]) / km > 3) fin--; // on remonte le long de la pente raide (> 3 dB/km)
  const a = Math.max(1, Math.round(fin * 0.02)), b = Math.max(a + 1, Math.round(fin * 0.04));
  const debut = mediane(s.slice(a, b));
  const avant = mediane(s.slice(Math.max(0, fin - Math.ceil(fin * 0.05)), Math.max(1, fin - Math.ceil(fin * 0.01))));
  return { perte: debut - avant, longueur: pts[fin][0], debut };
}

// ---------- CSV / TXT ----------
function lireTexte(texte) {
  const pts = [];
  texte.split(/\r?\n/).forEach(l => {
    l = l.trim();
    const parts = l.includes(";") ? l.split(";") : l.includes("\t") ? l.split("\t") : /\s/.test(l) ? l.split(/\s+/) : l.split(",");
    const nb = parts.map(x => parseFloat(x.trim().replace(",", "."))).filter(x => Number.isFinite(x));
    if (nb.length >= 2 && (!pts.length || nb[0] >= pts[pts.length - 1][0])) pts.push([nb[0], nb[1]]);
  });
  if (pts.length < 50) throw new Error("csv");
  if (pts[pts.length - 1][0] > 400) pts.forEach(q => q[0] /= 1000); // mètres → km
  const red = decimer(pts, 3000), e = estimer(red); // réduction avant calcul : évite de figer l'appareil sur un très gros fichier
  return { info: {}, trace: decimer(red.map(([x, y]) => [x, y - e.debut]), 700), evts: [], longueur: e.longueur, perte: e.perte, estime: true, format: "CSV" };
}

async function chargerMesure(fichier) {
  const etat = $("m-etat"); etat.className = "info";
  try {
    if (fichier.size > 30e6) throw new Error("taille");
    if (fichier.size < 20) throw new Error("format");
    const buf = await fichier.arrayBuffer(), debut = new Uint8Array(buf, 0, 4);
    const sor = debut[0] === 77 && debut[1] === 97 && debut[2] === 112 && debut[3] === 0; // « Map\0 »
    MESURE = sor ? lireSOR(buf) : lireTexte(new TextDecoder("latin1").decode(buf));
    MESURE.nom = fichier.name;
    $("m-perte").value = ""; $("m-km").value = "";
  } catch (e) {
    MESURE = null; etat.textContent = t(e.message === "taille" ? "m_err_taille" : "m_err_format"); etat.className = "info erreur";
  }
  majComparaison();
}

// ---------- Comparaison ----------
function pertesCalculees() {
  const v = id => Math.max(0, Number($(id).value) || 0);
  return v("c-km") * 0.35 + v("c-soud") * 0.1 + v("c-conn") * 0.5 + COUPLEURS[$("c-s1").value] + COUPLEURS[$("c-s2").value];
}

function majComparaison() {
  if (typeof $ !== "function" || !$("m-cmp")) return;
  const num = id => { const x = parseFloat(String($(id).value).replace(",", ".")); return x > 0 ? x : NaN; };
  const mp = num("m-perte"), mk = num("m-km");
  const perte = !Number.isNaN(mp) ? mp : MESURE?.perte, longueur = !Number.isNaN(mk) ? mk : MESURE?.longueur;
  const etat = $("m-etat");
  if (MESURE) {
    const i = MESURE.info, morceaux = [MESURE.nom, MESURE.format, [i.fabricant, i.modele].filter(Boolean).join(" "), i.lambda ? i.lambda + " nm" : "", i.impulsion ? i.impulsion + " ns" : ""].filter(Boolean);
    etat.textContent = morceaux.join(" · "); etat.className = "info";
  } else if (!etat.classList.contains("erreur")) etat.textContent = "";
  $("m-effacer").classList.toggle("cache", !MESURE);
  const donnees = perte > 0 || longueur > 0;
  $("m-cmp").classList.toggle("cache", !donnees);
  if (!donnees) return;

  const R = regleSfp(), BM = R.budget, T = pertesCalculees(), Lt = Math.max(0, Number($("c-km").value) || 0);
  const ligne = (nom, a, b, c, gras) => { const r = document.createElement("tr"); [nom, a, b, c].forEach(x => r.append(creer("td", String(x)))); if (gras) r.className = "gras"; return r; };
  const f = (x, d = 2) => Number.isFinite(x) ? x.toFixed(d) : "–", sg = x => Number.isFinite(x) ? (x > 0 ? "+" : "") + x.toFixed(2) : "–";
  const entete = document.createElement("tr");
  [t("m_param"), t("m_th"), t("m_me"), t("m_ec")].forEach(x => entete.append(creer("th", x)));
  $("m-table").replaceChildren(entete,
    ligne(t("m_long"), f(Lt), f(longueur), sg(longueur - Lt)),
    ligne(t("m_pt"), f(T), f(perte), sg(perte - T), true),
    ligne(t("m_rx"), f(R.tx - T), f(R.tx - perte), sg(T - perte)),
    ligne(t("m_seuil"), "", f(R.seuil, 0), ""),
    ligne(t("m_reste", { max: f(BM, 1) }), "", f(BM - perte), ""));

  let cle = "m_nodata", classe = "";
  if (perte > 0) {
    if (perte > BM) { cle = "m_ko_max"; classe = "ko"; }
    else if (perte <= T) { cle = "m_ok"; classe = "ok"; }
    else if (perte <= T + MARGE) { cle = "m_marge"; classe = "warn"; }
    else { cle = "m_ko"; classe = "ko"; }
  }
  const verdict = $("m-verdict");
  verdict.textContent = t(cle, { mesure: f(perte), calcul: f(T), ecart: f(Math.abs(perte - T)), max: f(BM, 1), marge: MARGE });
  verdict.className = "card resultat verdict " + classe;
  $("m-estime").classList.toggle("cache", !(MESURE?.estime && Number.isNaN(mp)));

  // Indice d'acceptation
  const nbAlertes = (MESURE?.evts || []).filter(estAlerte).length;
  $("m-indice").classList.toggle("cache", !(perte > 0));
  if (perte > 0) {
    const ind = indiceAcceptation(perte, T, nbAlertes, BM), coul = COULEURS_INDICE[ind];
    $("m-note").textContent = `${ind}/5`; $("m-note").style.color = coul;
    $("m-pastilles").replaceChildren(...[1, 2, 3, 4, 5].map(k => { const s = document.createElement("i"); s.className = k <= ind ? "plein" : ""; s.style.background = k <= ind ? coul : "transparent"; s.style.borderColor = coul; return s; }));
    $("m-idxlib").textContent = t("m_i" + ind) + (nbAlertes > 0 && perte <= T ? " · " + t("m_plaf") : "");
    $("m-indice").style.borderColor = coul;
  }
  const e0 = document.createElement("tr");
  [t("m_e_h1"), t("m_e_h2")].forEach(x => e0.append(creer("th", x)));
  $("m-echelle").replaceChildren(e0, ...[5, 4, 3, 2, 1, 0].map(k => { const r = document.createElement("tr"); r.append(creer("td", `${k}/5 · ${t("m_i" + k)}`), creer("td", t("m_e" + k, { max: f(BM, 1) }))); return r; }));

  // Événements mesurés
  const evts = MESURE?.evts || [];
  $("m-evbloc").classList.toggle("cache", !evts.length);
  if (evts.length) {
    const h = document.createElement("tr");
    [t("ev_km"), t("ev_evt"), t("ev_perte"), t("m_refl"), ""].forEach(x => h.append(creer("th", x)));
    $("m-ev").replaceChildren(h, ...evts.map((e, k) => {
      const coupleur = !e.fin && e.perte >= 3;
      const nom = k === 0 && e.km < 0.01 ? t("m_depart") : e.fin ? t("ev_fin") : coupleur ? t("m_spl") : e.reflectif ? t("m_ref") : t("m_nonref");
      const alerte = estAlerte(e);
      const r = ligne(e.km.toFixed(3), nom, e.fin ? "" : e.perte.toFixed(2), e.reflectif ? e.refl.toFixed(1) : "", alerte ? "⚠️" : "");
      if (alerte) r.className = "alerte";
      return r;
    }));
  }
  dessinerComparaison(longueur, Lt);
}

function dessinerComparaison(longueur, Lt) {
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, texte) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, x]) => e.setAttribute(k, x)); if (texte !== undefined) e.textContent = texte; return e; };
  const mes = MESURE?.trace || [], th = PROFIL?.pts || [];
  const total = Math.max(longueur || 0, Lt || 0, 0.1) * 1.04;
  const W = 360, H = 240, g = 40, d = 14, b = 44, r = 12;
  const ymin = Math.floor(Math.min(-30, ...mes.filter(q => q[0] <= total).map(q => q[1]), ...th.map(q => q[1])) / 5) * 5, yMax = 5;
  const X = x => g + (W - g - r) * x / total, Y = y => d + (H - d - b) * (yMax - Math.min(yMax, Math.max(ymin, y))) / (yMax - ymin);
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img" });
  for (let y = 0; y >= ymin; y -= 5) svg.append(el("line", { x1: g, x2: W - r, y1: Y(y), y2: Y(y), stroke: "var(--bord)" }), el("text", { x: g - 4, y: Y(y) + 3, "text-anchor": "end", "font-size": 9, fill: "var(--doux)" }, y));
  const pas = total <= 2 ? 0.5 : total <= 6 ? 1 : total <= 15 ? 2 : total <= 40 ? 5 : 10;
  for (let x = 0; x <= total; x += pas) svg.append(el("text", { x: X(x), y: H - b + 12, "text-anchor": "middle", "font-size": 9, fill: "var(--doux)" }, +x.toFixed(2)));
  svg.append(el("text", { x: g + (W - g - r) / 2, y: H - b + 25, "text-anchor": "middle", "font-size": 9.5, fill: "var(--doux)" }, t("t_dist")));
  const ligneSvg = (pts, couleur, extra = {}) => svg.append(el("polyline", { points: pts.filter(q => q[0] <= total).map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" "), fill: "none", stroke: couleur, "stroke-width": 1.6, "stroke-linejoin": "round", ...extra }));
  if (mes.length) ligneSvg(mes, "#e08a1e");
  if (th.length) ligneSvg(th, "var(--accent)", { "stroke-dasharray": "5 3" });
  // légende
  [["#e08a1e", "m_leg_mes", 0, ""], ["var(--accent)", "m_leg_calc", 110, "5 3"]].forEach(([c, cle, dx, da]) => {
    svg.append(el("line", { x1: g + dx, x2: g + dx + 18, y1: H - 8, y2: H - 8, stroke: c, "stroke-width": 2, "stroke-dasharray": da }), el("text", { x: g + dx + 22, y: H - 5, "font-size": 9.5, fill: "var(--texte)" }, t(cle)));
  });
  $("m-graph").replaceChildren(svg);
}

function effacerMesure() {
  MESURE = null; $("m-fichier").value = ""; $("m-perte").value = ""; $("m-km").value = ""; $("m-etat").textContent = ""; $("m-etat").className = "info";
  majComparaison();
}
