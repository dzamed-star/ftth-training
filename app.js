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
  ["accueil", "fibres", "materiel", "outil", "progres", "quiz", "bilan"].forEach(s => $(s).classList.toggle("cache", s !== id));
  $("onglets").classList.toggle("cache", id === "quiz" || id === "bilan");
  document.querySelectorAll("#onglets button").forEach(b => b.classList.toggle("actif", b.dataset.page === id));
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
const ICONES = ["📚", "🏢", "📡", "🧵", "🛠️", "🔍", "📉", "⚡", "📦"];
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
  const total = pertes + 3;
  const reste = 28 - total;
  $("resultat-bilan").textContent = t(reste >= 0 ? "conforme" : "depassement",
    { pertes: pertes.toFixed(2), total: total.toFixed(2), reste: Math.abs(reste).toFixed(2) });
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
  dessinerFiches("materiel", MATERIEL);
  ["c-s1", "c-s2"].forEach(id => $(id).options[0].text = t("aucun"));
  calculer();
  majBoutonSombre();
  $("btn-info").setAttribute("aria-label", t("concepteur"));
  accueil(); // changer de langue ramène à l'accueil
}

// Mode sombre
const systemeSombre = window.matchMedia("(prefers-color-scheme: dark)");
const estSombre = () => (document.documentElement.dataset.theme ?? (systemeSombre.matches ? "dark" : "light")) === "dark";

function majBoutonSombre() {
  $("btn-sombre").textContent = estSombre() ? "☀️" : "🌙";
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
$("c-s1").value = "1:4";
$("c-s2").value = "1:8";
["c-km", "c-soud", "c-conn", "c-s1", "c-s2"].forEach(id => $(id).oninput = calculer);
$("btn-train").onclick = () => demarrer(false);
$("btn-exam").onclick = () => demarrer(true);
$("btn-erreurs").onclick = () => demarrer(false, true);
$("btn-suivant").onclick = suivant;
$("btn-quitter").onclick = accueil;
$("btn-accueil").onclick = accueil;
document.querySelectorAll("#onglets button").forEach(b => b.onclick = () => ouvrir(b.dataset.page));
$("btn-info").onclick = () => $("info").showModal();
// Un toucher en dehors de la fiche la ferme
$("info").onclick = e => { if (e.target === $("info")) $("info").close(); };
$("langue").onchange = e => { ecrire("langue-choisie", e.target.value); changerLangue(e.target.value); };
changerLangue(lire("langue-choisie", "en"));

// Mode hors ligne (nécessite HTTPS, par exemple GitHub Pages)
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}
