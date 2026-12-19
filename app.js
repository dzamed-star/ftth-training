const $ = id => document.getElementById(id);
let langue = "en", TOUTES = [], THEMES = [];

const t = (cle, v = {}) => TEXTES[langue][cle].replace(/\{(\w+)\}/g, (_, k) => v[k]);

// Sens d'écriture selon le contenu (garde les termes techniques lisibles en arabe)
const sens = texte => /[\u0600-\u06FF]/.test(texte) ? "rtl" : "ltr";
function ecrireTexte(element, texte) {
  element.textContent = texte;
  element.dir = sens(texte);
}

// Rubriques Fibres et Matériel : titres et fiches dépliables
// Images des fiches : rubrique -> section -> fiche (null = pas d'image)
const IMAGES = {
  materiel: [["olt", "ont", "bng", "alimentation"], ["coupleur", "cable", "odf", "pbo", "connectique"]],
  fibres: [["monomode"], ["multimode"], ["cable_souterrain", "cable_aerien", "cable_interieur"], ["sc_apc", "sc_upc", "lc", "fc", "st"]]
};

// Une photo nom.jpg placée à côté de index.html remplace l'illustration nom.svg
function image(nom, texte) {
  const img = document.createElement("img");
  img.className = "photo";
  img.alt = texte;
  img.onerror = () => { img.onerror = null; img.src = `${nom}.svg`; };
  img.src = `${nom}.jpg`;
  return img;
}

function dessinerHistoire() {
  $("frise").replaceChildren(...HISTOIRE[langue].map(([an, icone, titre, texte]) => {
    const j = creer("div", "", "card jalon");
    const entete = creer("div", "", "jalon-tete");
    entete.append(creer("span", icone, "jalon-icone"), creer("b", an, "an"));
    entete.querySelector(".an").dir = "ltr";
    j.append(entete, creer("h3", titre), creer("p", texte));
    j.removeAttribute("dir"); entete.removeAttribute("dir");
    return j;
  }));
}

// Date et heure du jour, mises à jour chaque seconde
const LOCALES = { en: "en-US", ar: "ar-DZ-u-ca-gregory-nu-latn", fr: "fr-FR" };
function horloge() {
  const m = new Date(), loc = LOCALES[langue] || "en-US";
  const jour = m.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const heure = m.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
  $("horloge").textContent = `${jour} · ${heure}`;
}

function dessinerFiches(id, donnees) {
  $(id).replaceChildren(...donnees[langue].flatMap(([titre, fiches], section) => [
    creer("h2", titre),
    ...fiches.map(([nom, resume, details], k) => {
      const fiche = creer("details", "", "card");
      const entete = creer("summary", "");
      entete.append(creer("strong", nom), creer("span", resume, "info"));
      const photo = IMAGES[id][section]?.[k];
      if (photo) entete.append(image(photo, nom));
      const liste = creer("ul", "");
      liste.append(...details.map(d => creer("li", d)));
      [fiche, entete, liste].forEach(e => e.removeAttribute("dir"));
      fiche.append(entete, liste);
      return fiche;
    })
  ]));
}

function charger() {
  THEMES = Object.keys(BANQUES[langue]);
  // id = thème-position : identique dans toutes les langues
  TOUTES = Object.values(BANQUES[langue]).flatMap((liste, n) =>
    liste.map(([q, choix, bonne, expl], k) => ({ id: `${n}-${k}`, n, theme: THEMES[n], q, choix, bonne, expl })));
}

let session = [], index = 0, reponses = [], examen = false, minuteur = null;

// Stockage local (progression de l'utilisateur)
function lire(cle, defaut) {
  try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; } catch { return defaut; }
}
function ecrire(cle, valeur) {
  try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch {}
}

function melanger(t) {
  const a = [...t];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function afficher(id) {
  ["coeur", "accueil", "histoire", "materiel", "outil", "optique", "devis", "progres", "quiz", "bilan"].forEach(s => $(s).classList.toggle("cache", s !== id));
  $("onglets").classList.toggle("cache", id === "quiz" || id === "bilan");
  document.querySelectorAll("#onglets button").forEach(b => b.classList.toggle("actif", b.dataset.page === (id === "devis" ? "outil" : id)));
  document.querySelectorAll(".sous-onglets button").forEach(b => b.classList.toggle("actif", b.dataset.page === id));
  window.scrollTo(0, 0);
}

function creer(balise, texte, classe) {
  const e = document.createElement(balise);
  ecrireTexte(e, texte);
  if (classe) e.className = classe;
  return e;
}

function actualiser() {
  const erreurs = lire("erreurs", []);
  const meilleur = lire("meilleur", 0);
  $("s-meilleur").textContent = `${meilleur}%`;
  $("s-revoir").textContent = erreurs.length;
  $("s-total").textContent = TOUTES.length;
  $("btn-erreurs").disabled = erreurs.length === 0;
}

function ouvrir(page) {
  clearInterval(minuteur);
  actualiser();
  afficher(page);
}
const accueil = () => ouvrir("accueil");

// Tuiles des thèmes et choix du nombre de questions
const ICONES = ["📚", "🏢", "📡", "🧵", "🛠️", "🔍", "📉", "⚡", "📦", "📝", "📐", "🔄", "🚧", "🔗", "🩺", "✅", "🏅", "🔌", "🗄️"];
let theme = "tous";

function dessinerChoix() {
  $("themes").replaceChildren(...["tous", ...THEMES.keys()].map((v, k) => {
    const b = creer("button", "", String(v) === theme ? "actif" : "");
    b.removeAttribute("dir");
    b.append(creer("b", ICONES[k] ?? "📘"), creer("span", v === "tous" ? t("tous") : THEMES[v]));
    b.onclick = () => { theme = String(v); dessinerChoix(); };
    return b;
  }));
  $("segments").replaceChildren(...[...$("nombre").options].map(o => {
    const b = creer("button", o.text, o.selected ? "actif" : "");
    b.onclick = () => { $("nombre").value = o.value; dessinerChoix(); };
    return b;
  }));
}

function demarrer(modeExamen, seulementErreurs = false) {
  const erreurs = lire("erreurs", []);
  const source = seulementErreurs
    ? TOUTES.filter(x => erreurs.includes(x.id))
    : TOUTES.filter(x => theme === "tous" || x.n === Number(theme));
  session = melanger(source).slice(0, Number($("nombre").value));
  if (!session.length) return;
  examen = modeExamen;
  index = 0;
  reponses = [];
  afficher("quiz");
  poser();
}

function poser() {
  const x = session[index];
  $("progression").textContent = t("progression", { i: index + 1, n: session.length, theme: x.theme });
  $("jauge").style.width = `${100 * (index + 1) / session.length}%`;
  ecrireTexte($("question"), x.q);
  $("explication").textContent = "";
  $("btn-suivant").classList.add("cache");
  $("choix").replaceChildren(...melanger(x.choix.map((_, i) => i)).map(i => {
    const b = creer("button", x.choix[i], "choix");
    b.dataset.i = i;
    b.onclick = () => repondre(i);
    return b;
  }));

  clearInterval(minuteur);
  $("chrono").textContent = "";
  if (examen) {
    let reste = 30;
    $("chrono").textContent = t("chrono", { s: reste });
    minuteur = setInterval(() => {
      $("chrono").textContent = t("chrono", { s: --reste });
      if (reste <= 0) repondre(-1);
    }, 1000);
  }
}

function repondre(i) {
  clearInterval(minuteur);
  const x = session[index];
  reponses.push(i);

  const erreurs = new Set(lire("erreurs", []));
  i === x.bonne ? erreurs.delete(x.id) : erreurs.add(x.id);
  ecrire("erreurs", [...erreurs]);

  if (examen) return suivant();

  document.querySelectorAll(".choix").forEach(b => {
    b.disabled = true;
    const n = Number(b.dataset.i);
    if (n === x.bonne) { b.classList.add("bon"); b.textContent = "✔ " + b.textContent; }
    else if (n === i) { b.classList.add("faux"); b.textContent = "✘ " + b.textContent; }
  });
  ecrireTexte($("explication"), x.expl);
  $("btn-suivant").classList.remove("cache");
}

function suivant() {
  index++;
  index < session.length ? poser() : terminer();
}

function terminer() {
  clearInterval(minuteur);
  const bons = session.filter((x, k) => reponses[k] === x.bonne).length;
  const pct = Math.round(100 * bons / session.length);
  if (examen) ecrire("meilleur", Math.max(pct, lire("meilleur", 0)));
  $("pct").textContent = `${pct}%`;
  $("anneau").style.setProperty("--p", pct);
  $("score").textContent = t("score", { bons, n: session.length, pct });

  $("corrige").replaceChildren(...session.flatMap((x, k) => {
    if (reponses[k] === x.bonne) return [];
    const bloc = creer("div", "", "item");
    bloc.append(
      creer("strong", x.q),
      creer("div", t("votre")),
      creer("div", x.choix[reponses[k]] ?? t("ecoule")),
      creer("div", t("bonne")),
      creer("div", x.choix[x.bonne]),
      creer("div", x.expl, "info"));
    return [bloc];
  }));
  if (bons === session.length) $("corrige").append(creer("p", t("parfait")));
  afficher("bilan");
}

// Calculateur de bilan optique
const COUPLEURS = { "0": 0, "1:2": 3.5, "1:4": 7, "1:8": 10.5, "1:16": 14, "1:32": 17.5, "1:64": 21 };

function calculer() {
  const val = id => Math.max(0, Number($(id).value) || 0);
  const pertes = val("c-km") * 0.35 + val("c-soud") * 0.1 + val("c-conn") * 0.5
    + COUPLEURS[$("c-s1").value] + COUPLEURS[$("c-s2").value];
  const marge = val("c-marge"), total = pertes + marge;
  const R = regleSfp(), reste = R.budget - total;
  tracerOTDR();
  majSfp();
  $("resultat-bilan").textContent = t(reste >= 0 ? "conforme" : "depassement",
    { pertes: pertes.toFixed(2), total: total.toFixed(2), reste: Math.abs(reste).toFixed(2), max: R.budget.toFixed(1) })
    + "\n" + t("rx", { rx: (R.tx - pertes).toFixed(1), seuil: R.seuil }) + (marge > 0 ? t("rx_m", { rxm: (R.tx - total).toFixed(1) }) : "");
}

// Note de calcul quantitatif des fibres (uplink, transport, D1, D2)
const CAPACITES = [12, 24, 48, 72, 96, 144, 288];
const capacite = n => n <= 0 ? "-" : n <= 288 ? `${CAPACITES.find(c => c >= n)}F` : `${Math.ceil(n / 288)} × 288F`;

function calcQuant() {
  tracerOTDR();
  const v = id => Math.max(0, Number($(id).value) || 0);
  const reserve = 1 + v("q-spare") / 100;
  const homes = Math.ceil(v("q-homes")), n1 = Number($("q-n1").value), n2 = Number($("q-n2").value);
  const pon = Math.ceil(homes / (n1 * n2));
  const olt = Math.ceil(pon / Math.max(1, v("q-ports")));
  const upl = Math.ceil(olt * v("q-upl") * 2 * reserve);
  const tr = Math.ceil(pon * Number($("q-prot").value) * reserve);
  const d1 = Math.ceil(pon * n1 * reserve);
  const cablesD2 = Math.ceil(homes / Math.min(12, Math.max(1, v("p-d2use"))));
  const d2 = cablesD2 * 12;
  const fkm = [[tr, "q-lt"], [d1, "q-l1"], [d2, "q-l2"]].map(([f, l]) => f * v(l));
  const ligne = (...cases) => { const tr = document.createElement("tr"); cases.forEach(c => tr.append(creer("td", String(c)))); return tr; };
  const entete = document.createElement("tr");
  [t("r_seg"), t("r_fib"), t("r_cap"), t("r_fkm")].forEach(x => entete.append(creer("th", x)));
  $("q-table").replaceChildren(entete,
    ligne(t("r_pon"), pon, "", ""), ligne(t("r_olt"), olt, "", ""),
    ligne(t("r_sp1"), pon, "", ""), ligne(t("r_sp2"), n2 > 1 ? pon * n1 : 0, "", ""),
    ligne(t("r_upl"), upl, capacite(upl), "-"),
    ligne(t("r_tr"), tr, capacite(tr), fkm[0].toFixed(1)),
    ligne(t("r_d1"), d1, capacite(d1), fkm[1].toFixed(1)),
    ligne(t("r_d2"), d2, `12F × ${cablesD2}`, fkm[2].toFixed(1)),
    ligne(t("r_tot"), "", "", fkm.reduce((a, b) => a + b, 0).toFixed(1)));
}

let LIGNES_ODN = [];
const CAP_SRO = { 48: 6, 144: 18, 288: 36 }; // coupleurs 1:8 supportés par type de SRO

function calcPassifs() {
  const v = id => Math.max(0, Number($(id).value) || 0);
  const reserve = 1 + v("q-spare") / 100;
  const homes = Math.ceil(v("q-homes")), n1 = Number($("q-n1").value), n2 = Number($("q-n2").value);
  const pon = Math.ceil(homes / (n1 * n2));
  const olt = Math.ceil(pon / Math.max(1, v("q-ports")));
  const upl = Math.ceil(olt * v("q-upl") * 2 * reserve);
  const tr = Math.ceil(pon * Number($("q-prot").value) * reserve);
  const d1 = Math.ceil(pon * n1 * reserve);
  const plusPetit = (gamme, n) => gamme.find(c => c >= n) ?? gamme[gamme.length - 1];
  const nbSro = Math.ceil(homes / Math.max(1, v("p-sro")));
  const chargeSro = Math.ceil((tr + d1) / nbSro);
  // SRO 48/144/288 FO = 6/18/36 coupleurs niveau 1 ; taux de remplissage recommandé 83,33 % (5/6) : 5, 15 ou 30 coupleurs utilisables
  const gSro = [48, 144, 288], utile = c => Math.floor(CAP_SRO[c] * 5 / 6);
  const splSro = n1 > 1 ? Math.ceil(pon / nbSro) : 0;
  const typeSro = n1 > 1 ? (gSro.find(c => utile(c) >= splSro) ?? 288) : plusPetit(gSro, chargeSro);
  const totalSro = nbSro * Math.ceil(n1 > 1 ? splSro / utile(288) : chargeSro / 288);
  $("p-sro-info").textContent = n1 > 1 ? t("p_sro_info", { type: typeSro, cap: CAP_SRO[typeSro], util: utile(typeSro), spl: splSro, taux: (splSro / CAP_SRO[typeSro] * 100).toFixed(1).replace(".", langue === "en" ? "." : ",") }) : "";
  const parPbo = n2 > 1 ? n2 : Math.min(16, Math.max(1, v("p-pbo")));
  const typePbo = parPbo <= 8 ? 8 : 16;
  const pbo = n2 > 1 ? pon * n1 : Math.ceil(homes / parPbo);
  const odf = tr + upl;
  const pig = odf + (tr + d1) + homes;
  const soud = odf + (tr + d1) + (d1 + homes) + homes;
  const bobine = Math.max(0.1, v("p-drum"));
  const gBpe = [24, 36, 48, 72], gCab = [24, 36, 72];
  const pointsT = Math.max(0, Math.ceil(v("q-lt") / bobine) - 1) * (Number($("q-prot").value) === 2 ? 2 : 1);
  const pointsD = nbSro * Math.max(0, Math.ceil(v("q-l1") / bobine) - 1);
  const fibD = Math.ceil(d1 / nbSro);
  const lignesP = [];
  const ligne = (a, b, c = "", cle = "") => { lignesP.push({ cle, nom: a, qty: Number(b), km: Number(c) || 0 }); const r = document.createElement("tr"); r.append(creer("td", a), creer("td", String(b)), creer("td", String(c))); return r; };
  // Câbles en conduite : autant de 72 FO que nécessaire, plus un câble 24/36/72 pour le reste
  const cables = (nom, fibres, nb, km, cle) => {
    const n72 = Math.floor(fibres / 72), reste = fibres - n72 * 72, lots = [];
    if (n72 > 0) lots.push([72, n72 * nb]);
    if (reste > 0) lots.push([plusPetit(gCab, reste), nb]);
    return lots.map(([type, n]) => ligne(`${nom} ${type}FO, ${t("p_cond")}`, n, (n * km).toFixed(1), `${cle}_${type}`));
  };
  const boitiers = (nom, points, fibres, cle) => {
    const total = points * Math.ceil(fibres / 72);
    return total > 0 ? [ligne(`${nom} ${plusPetit(gBpe, fibres)}FO, ${t("p_ch")}`, total, "", `${cle}_${plusPetit(gBpe, fibres)}`)] : [];
  };
  const cablesD2 = Math.ceil(homes / Math.min(12, Math.max(1, v("p-d2use")))), surFacade = Math.round(cablesD2 * Math.min(100, v("p-facade")) / 100);
  const kmD2 = v("q-l2");
  const entete = document.createElement("tr");
  [t("p_item"), t("p_qty"), t("p_km")].forEach(x => entete.append(creer("th", x)));
  $("p-table").replaceChildren(entete,
    ligne(t("r_sp1"), pon, "", "spl1"), ligne(t("r_sp2"), n2 > 1 ? pon * n1 : 0, "", "spl2"),
    ligne(`${t("p_sro_r")} ${typeSro}FO`, totalSro, "", `sro_${typeSro}`), ligne(`${t("p_pbo_r")} ${typePbo}`, pbo, "", `pbo_${typePbo}`), ligne(t("p_pto_r"), homes, "", "pto"),
    ligne(t("p_odf"), odf, "", "odf"), ligne(t("p_cord"), pon + olt * v("q-upl"), "", "cord"), ligne(t("p_pig"), pig, "", "pig"),
    ligne(t("p_spl"), soud, "", "soud"), ligne(t("p_tray"), Math.ceil(soud / 12), "", "tray"),
    ...cables(t("p_cab_t"), tr, 1, v("q-lt"), "cab_t"), ...cables(t("p_cab_d1"), fibD, nbSro, v("q-l1"), "cab_d1"),
    ...[[surFacade, "p_fa", "cab_d2_fa"], [cablesD2 - surFacade, "p_po", "cab_d2_po"]].filter(([n]) => n > 0)
      .map(([n, lieu, cle]) => ligne(`${t("p_cab_d2")} 12FO, ${t(lieu)}`, n, (n * kmD2).toFixed(1), cle)),
    ...boitiers(t("p_bt"), pointsT, tr, "bpe_t"), ...boitiers(t("p_bd"), pointsD, fibD, "bpe_d"));
  LIGNES_ODN = lignesP;
  calcDevis();
}

// Schéma de la liaison, façon trace OTDR : de l'OLT jusqu'à l'ONT
function tracerOTDR() {
  const v = id => Math.max(0, Number($(id).value) || 0);
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, texte) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, x]) => e.setAttribute(k, x)); if (texte !== undefined) e.textContent = texte; return e; };
  const total = Math.max(0.1, v("c-km")), alpha = 0.35;
  const lg = [v("q-lt"), v("q-l1"), v("q-l2")], somme = lg.reduce((a, b) => a + b, 0) || 3;
  const [lt, l1, l2] = (somme ? lg : [1, 1, 1]).map(x => x / (somme || 3) * total);
  const sites = [[0, "OLT"], [lt, "SRO"], [lt + l1, "PBO"], [total, "ONT"]];
  const debut = [0, lt, lt + l1], fin = [lt, lt + l1, total];

  const evts = []; // { x, type, perte }
  const nbConn = Math.round(v("c-conn")), places = [0, lt, lt + l1, total];
  for (let k = 0; k < nbConn; k++) evts.push({ x: places[Math.min(k, 3)], type: "ev_conn", perte: 0.5, ordre: 0 });
  const nbSoud = Math.round(v("c-soud")), part = lg.map(x => Math.floor(nbSoud * x / somme));
  part[0] += nbSoud - part.reduce((a, b) => a + b, 0);
  part.forEach((m, s) => { for (let k = 1; k <= m; k++) evts.push({ x: debut[s] + (fin[s] - debut[s]) * k / (m + 1), type: "ev_soud", perte: 0.1, ordre: 1 }); });
  if (COUPLEURS[$("c-s1").value] > 0) evts.push({ x: lt, type: "ev_spl", perte: COUPLEURS[$("c-s1").value], nom: $("c-s1").value, ordre: 2 });
  if (COUPLEURS[$("c-s2").value] > 0) evts.push({ x: lt + l1, type: "ev_spl", perte: COUPLEURS[$("c-s2").value], nom: $("c-s2").value, ordre: 2 });
  evts.sort((a, b) => a.x - b.x || a.ordre - b.ordre);

  // Niveau (dB) : pente de la fibre entre deux événements, marche à chaque événement
  const dx = total * 0.012;
  let niveau = 0, xPrec = 0;
  const pts = [[0, 0]];
  evts.forEach(e => {
    niveau -= alpha * (e.x - xPrec); xPrec = e.x;
    pts.push([e.x, niveau]);
    if (e.type === "ev_conn") pts.push([e.x + dx * 0.4, niveau + 1.6]);
    niveau -= e.perte; e.niveau = niveau;
    pts.push([e.x + dx, niveau]);
  });
  niveau -= alpha * (total - xPrec); pts.push([total, niveau]);

  const W = 360, H = 262, g = 40, d = 34, b = 38, r = 12;
  const yMax = 3, yMin = Math.floor(Math.min(-30, niveau - 3, -budgetMax() - 2) / 5) * 5;
  const X = x => g + (W - g - r) * x / total, Y = y => d + (H - d - b) * (yMax - y) / (yMax - yMin);
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img" });
  const doux = "var(--doux)", bord = "var(--bord)";
  for (let y = 0; y >= yMin; y -= 5) {
    svg.append(el("line", { x1: g, x2: W - r, y1: Y(y), y2: Y(y), stroke: bord }), el("text", { x: g - 4, y: Y(y) + 3, "text-anchor": "end", "font-size": 9, fill: doux }, y));
  }
  const pas = total <= 2 ? 0.5 : total <= 6 ? 1 : total <= 15 ? 2 : 5;
  for (let x = 0; x <= total + 1e-9; x += pas) svg.append(el("text", { x: X(x), y: H - b + 12, "text-anchor": "middle", "font-size": 9, fill: doux }, +x.toFixed(2)));
  svg.append(el("text", { x: g + (W - g - r) / 2, y: H - 6, "text-anchor": "middle", "font-size": 9.5, fill: doux }, t("t_dist")),
    el("text", { x: 10, y: d + (H - d - b) / 2, "text-anchor": "middle", "font-size": 9.5, fill: doux, transform: `rotate(-90 10 ${d + (H - d - b) / 2})` }, t("t_niv")));
  [[-budgetMax(), "#d64545", "t_lim"], ...(v("c-marge") > 0 ? [[-(budgetMax() - v("c-marge")), "#e08a1e", "t_marge"]] : [])].forEach(([y, c, cle]) => {
    svg.append(el("line", { x1: g, x2: W - r, y1: Y(y), y2: Y(y), stroke: c, "stroke-dasharray": "5 4", "stroke-width": 1.2 }),
      el("text", { x: W - r - 2, y: Y(y) - 3, "text-anchor": "end", "font-size": 8.5, fill: c }, t(cle, { max: +budgetMax().toFixed(1), marge: v("c-marge") })));
  });
  const fin_ligne = [-99, -99, -99]; // décale les étiquettes trop proches sur 3 rangées
  sites.forEach(([x, nom]) => {
    const px = Math.min(W - 16, Math.max(g + 8, X(x)));
    let rang = fin_ligne.findIndex(f => px - f >= 30); if (rang < 0) rang = 2;
    fin_ligne[rang] = px;
    svg.append(el("line", { x1: X(x), x2: X(x), y1: 12 + rang * 9, y2: H - b, stroke: bord, "stroke-dasharray": "2 3" }),
      el("text", { x: px, y: 10 + rang * 9, "text-anchor": "middle", "font-size": 9, "font-weight": 700, fill: "var(--texte)" }, nom));
  });
  svg.append(el("polyline", { points: pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" "), fill: "none", stroke: "var(--accent)", "stroke-width": 1.8, "stroke-linejoin": "round" }));
  PROFIL = { pts, total };
  $("otdr").replaceChildren(svg);

  // Tableau d'événements, comme sur un OTDR
  const ligne = (...c) => { const r = document.createElement("tr"); c.forEach(x => r.append(creer("td", String(x)))); return r; };
  const entete = document.createElement("tr");
  [t("ev_km"), t("ev_evt"), t("ev_perte"), t("ev_niv")].forEach(x => entete.append(creer("th", x)));
  $("ev-table").replaceChildren(entete,
    ...evts.map(e => ligne(e.x.toFixed(2), t(e.type) + (e.nom ? ` ${e.nom}` : ""), e.perte.toFixed(1), e.niveau.toFixed(1))),
    ligne(total.toFixed(2), t("ev_fin"), "", niveau.toFixed(1)));
  majComparaison();
}

// Devis : CANALISATION (génie civil) et ODN (remplacement du cuivre par la fibre)
let PRIX = Object.fromEntries(Object.entries(lire("prix", {}) ?? {}).filter(([k, v]) => /^[a-z0-9_]+$/.test(k) && Number.isFinite(v) && v >= 0)); // valeurs relues du stockage vérifiées
const nf = n => Math.round(n).toLocaleString(langue === "fr" ? "fr-FR" : "en-US");
let articles = []; // { section, qty, cle }

function calcDevis() {
  const v = id => Math.max(0, Number($(id).value) || 0);
  const route = Math.round((v("q-lt") + v("q-l1")) * 1000);
  const neuf = Math.round(route * Math.min(100, v("d-pct")) / 100);
  const espace = Math.max(1, v("d-espace"));
  const homes = Math.ceil(v("q-homes"));
  const km = prefixes => LIGNES_ODN.filter(l => prefixes.some(p => l.cle.startsWith(p))).reduce((s, l) => s + l.km, 0);
  const can = [["tranchee", "ml", neuf], ["fourreau", "ml", neuf], ["chambre", "u", neuf > 0 ? Math.ceil(neuf / espace) + 1 : 0],
    ["chaussee", "ml", neuf], ["curage", "ml", route - neuf]].map(([cle, u, qty]) => ({ cle: "can_" + cle, nom: t("d_i_" + cle), unite: u, qty }));
  const odn = [{ cle: "odn_cuivre", nom: t("d_i_cuivre"), unite: "ml", qty: Math.round((v("q-lt") + v("q-l1") + v("q-l2")) * 1000) },
    ...LIGNES_ODN.filter(l => l.cle).map(l => l.cle.startsWith("cab_")
      ? { cle: "odn_" + l.cle, nom: l.nom, unite: "ml", qty: Math.round(l.km * 1000) }
      : { cle: "odn_" + l.cle, nom: l.nom, unite: "u", qty: l.qty }),
    { cle: "odn_pose_c", nom: t("d_i_pose_c"), unite: "ml", qty: Math.round(km(["cab_t", "cab_d1"]) * 1000) },
    { cle: "odn_pose_d2", nom: t("d_i_pose_d2"), unite: "ml", qty: Math.round(km(["cab_d2"]) * 1000) },
    { cle: "odn_recette", nom: t("d_i_recette"), unite: "u", qty: homes }];
  articles = [];
  const dessiner = (id, liste, section) => $(id).replaceChildren(...liste.filter(x => x.qty > 0).map(x => {
    const tot = creer("strong", "0"), saisie = document.createElement("input");
    saisie.type = "number"; saisie.min = "0"; saisie.step = "any"; saisie.inputMode = "decimal"; saisie.className = "prix";
    saisie.placeholder = t("d_pu"); saisie.value = PRIX[x.cle] ?? "";
    const art = { section, qty: x.qty, cle: x.cle, tot };
    articles.push(art);
    saisie.oninput = () => { PRIX[x.cle] = Number(saisie.value) || 0; ecrire("prix", PRIX); majTotaux(); };
    const bloc = document.createElement("div"); bloc.className = "art";
    const calc = document.createElement("div"); calc.className = "art-calc";
    calc.append(creer("span", `${nf(x.qty)} ${t("u_" + x.unite)}`), creer("span", "×"), saisie, creer("span", "="), tot);
    bloc.append(creer("div", x.nom, "art-nom"), calc);
    return bloc;
  }));
  dessiner("dv-can", can, "can"); dessiner("dv-odn", odn, "odn");
  majTotaux();
}

function majTotaux() {
  const somme = s => articles.filter(a => a.section === s).reduce((tot, a) => tot + a.qty * (PRIX[a.cle] || 0), 0);
  articles.forEach(a => a.tot.textContent = nf(a.qty * (PRIX[a.cle] || 0)));
  const can = somme("can"), odn = somme("odn"), ht = can + odn, tva = ht * Math.max(0, Number($("d-tva").value) || 0) / 100;
  const ligne = (nom, val, gras) => { const r = document.createElement("tr"); r.append(creer("td", nom), creer("td", `${nf(val)} DA`)); if (gras) r.className = "gras"; return r; };
  $("dv-tot").replaceChildren(ligne(t("d_s_can"), can), ligne(t("d_s_odn"), odn), ligne(t("d_s_ht"), ht, true), ligne(t("d_s_tva"), tva), ligne(t("d_s_ttc"), ht + tva, true));
}

function changerLangue(code) {
  langue = TEXTES[code] ? code : "en";
  $("langue").value = langue;
  document.documentElement.lang = langue;
  document.documentElement.dir = langue === "ar" ? "rtl" : "ltr";
  charger();
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));

  dessinerChoix();
  dessinerFiches("fibres", FIBRES);
  dessinerHistoire();
  dessinerFiches("materiel", MATERIEL);
  ["c-s1", "c-s2"].forEach(id => $(id).options[0].text = t("aucun"));
  calculer();
  calcQuant();
  calcPassifs();
  $("drapeau").src = { en: "flag-us.svg", ar: "flag-dz.svg", fr: "flag-fr.svg" }[langue];
  majBoutonSombre();
  $("btn-info").setAttribute("aria-label", t("concepteur"));
  $("noyau").setAttribute("aria-label", t("c_laser"));
  horloge();
  ouvrir("coeur"); // changer de langue ramène à la page d'accueil
}

// Mode sombre
const systemeSombre = window.matchMedia("(prefers-color-scheme: dark)");
const estSombre = () => (document.documentElement.dataset.theme ?? (systemeSombre.matches ? "dark" : "light")) === "dark";

function majBoutonSombre() {
  $("btn-sombre").querySelector(".ic").textContent = estSombre() ? "☀️" : "🌙";
  $("btn-sombre").querySelector(".lib").textContent = t(estSombre() ? "bt_jour" : "bt_nuit");
  $("btn-sombre").setAttribute("aria-label", t(estSombre() ? "mode_clair" : "mode_sombre"));
}

// Initialisation
const choixMode = lire("mode", null);
if (choixMode === "dark" || choixMode === "light") document.documentElement.dataset.theme = choixMode;
$("btn-sombre").onclick = () => {
  const mode = estSombre() ? "light" : "dark";
  document.documentElement.dataset.theme = mode;
  ecrire("mode", mode);
  majBoutonSombre();
};
systemeSombre.addEventListener("change", majBoutonSombre);
["c-s1", "c-s2"].forEach(id => Object.keys(COUPLEURS).forEach(c => $(id).append(new Option(c))));
$("c-s1").value = "1:8";
$("c-s2").value = "1:8";
[1, 2, 4, 8, 16, 32].forEach(n => $("q-n1").append(new Option(`1:${n}`, n)));
[1, 2, 4, 8, 16].forEach(n => $("q-n2").append(new Option(`1:${n}`, n)));
$("q-n1").value = 8; $("q-n2").value = 8;
["q-homes", "q-spare", "q-n1", "q-n2", "q-ports", "q-upl", "q-lt", "q-l1", "q-l2", "q-prot"].concat(["p-sro", "p-pbo", "p-drum", "p-facade", "p-d2use"]).forEach(id => $(id).oninput = () => { calcQuant(); calcPassifs(); });
$("btn-print").onclick = () => window.print();
$("btn-print2").onclick = () => window.print();
["d-pct", "d-espace"].forEach(id => $(id).oninput = calcDevis);
$("d-tva").oninput = majTotaux;
["c-km", "c-soud", "c-conn", "c-s1", "c-s2", "c-tx", "c-marge"].forEach(id => $(id).oninput = calculer);
$("c-sfp").onchange = () => { $("c-tx").value = SFP[$("c-sfp").value].tx; calculer(); };
$("m-fichier").onchange = e => e.target.files[0] && chargerMesure(e.target.files[0]);
["m-perte", "m-km"].forEach(id => $(id).oninput = majComparaison);
$("m-effacer").onclick = effacerMesure;
brancherVue();
$("horloge").onclick = horloge;
setInterval(horloge, 1000);
document.addEventListener("visibilitychange", horloge);
$("btn-train").onclick = () => demarrer(false);
$("btn-exam").onclick = () => demarrer(true);
$("btn-erreurs").onclick = () => demarrer(false, true);
$("btn-suivant").onclick = suivant;
$("btn-quitter").onclick = accueil;
$("btn-accueil").onclick = accueil;
$("btn-home").onclick = () => ouvrir("coeur");
// Impulsion laser au centre du cœur de la fibre (clic, toucher ou clavier)
let finTir = 0;
const tirer = () => {
  const n = $("noyau");
  n.classList.remove("tir"); void n.getBoundingClientRect(); n.classList.add("tir");
  clearTimeout(finTir); finTir = setTimeout(() => n.classList.remove("tir"), 1200);
};
$("noyau").onclick = tirer;
$("noyau").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tirer(); } };
document.querySelectorAll("#onglets button, .sous-onglets button, .hero + .phares2 button[data-page], .autres button[data-page]").forEach(b => b.onclick = () => ouvrir(b.dataset.page));
$("btn-info").onclick = () => $("info").showModal();
// Un toucher en dehors de la fiche la ferme
$("info").onclick = e => { if (e.target === $("info")) $("info").close(); };
$("langue").onchange = e => { ecrire("langue-choisie", e.target.value); changerLangue(e.target.value); };
changerLangue(lire("langue-choisie", "en"));

// Mode hors ligne (nécessite HTTPS, par exemple GitHub Pages)
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}
