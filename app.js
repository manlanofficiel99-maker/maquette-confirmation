"use strict";
{
const C = window.INVITATION, $ = id => document.getElementById(id);
const el = (tag, texte, classe) => { const e = document.createElement(tag); if (texte != null) e.textContent = texte; if (classe) e.className = classe; return e; };
const mettre = (id, t) => { $(id).textContent = t; };
const debut = new Date(C.debut), fin = new Date(C.fin), JOUR = 864e5;
const dePrenom = (/^[aeiouyhéèêàâîïôû]/i.test(C.prenom) ? "d'" : "de ") + C.prenom;
const nomJour = (d, w) => new Intl.DateTimeFormat("fr-FR", { weekday: w || "long", timeZone: "Africa/Ouagadougou" }).format(d);
const dateLongue = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Ouagadougou" }).format(debut);
const Date1 = dateLongue[0].toUpperCase() + dateLongue.slice(1);
const wa = (numero, texte) => "https://wa.me/" + String(numero).replace(/\D/g, "") + "?text=" + encodeURIComponent(texte);
const versMaps = lieu => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lieu);


/* Textes */
mettre("logo", C.prenom); mettre("prenom", C.prenom); mettre("dons-prenom", C.prenom); mettre("date", Date1 + ", " + C.ville);
mettre("titre-mot", C.titreMot); mettre("mot", C.mot); mettre("parents", C.parents); mettre("marraine", C.marraine); mettre("tenue", C.tenue); mettre("label-voeu", "Un mot pour " + C.prenom + " (facultatif)");
mettre("cadeau-titre", C.cadeau.titre); mettre("cadeau-texte", C.cadeau.texte); mettre("limite", C.reponseAvant);
mettre("pied-noms", C.prenom); mettre("pied-date", "Confirmation, " + dateLongue + ", " + C.ville);
if (C.photos.portrait) { $("portrait").src = C.photos.portrait; $("portrait").alt = C.descriptions.portrait; } else $("portrait").hidden = true;
if (C.proche) {
  mettre("proche-titre", C.proche.titre); mettre("proche-texte", C.proche.texte); mettre("proche-nom", C.proche.nom);
  if (C.photos.proche) { $("photo-proche").src = C.photos.proche; $("photo-proche").alt = C.descriptions.proche; } else { document.querySelector(".fenetre").hidden = true; $("proche").classList.add("seul"); }
} else $("proche").hidden = true;
$("demo").hidden = !C.demo;
$("contact").href = wa(C.whatsapp, "Bonjour, j'ai une question sur la confirmation " + dePrenom + ".");
if (C.signature.whatsapp) {
  const a = el("a", C.signature.texte); a.href = wa(C.signature.whatsapp, "Bonjour, je voudrais une invitation comme celle " + dePrenom + ".");
  a.target = "_blank"; a.rel = "noopener noreferrer"; $("signature").append(a);
} else mettre("signature", C.signature.texte);
$("signe").hidden = !C.signature.texte;

/* Lien personnalisé : index.html?invite=Tante Fati */
const invite = (new URLSearchParams(location.search).get("invite") || "").trim().slice(0, 60);
mettre("pour", invite ? invite + ", venez à sa confirmation" : "Venez à sa confirmation");
if (invite) $("nom").value = invite;
mettre("voile-texte", invite ? invite + ", " + C.ouverture : C.ouverture);

/* Temps restant, en une phrase */
const jours = Math.floor(debut / JOUR) - Math.floor(Date.now() / JOUR);
if (jours < 0) mettre("pour", "Sa confirmation a eu lieu");
mettre("attente", jours > 1 ? "Dans " + jours + " jours, à " + C.programme[0].heure : jours === 1 ? "C'est demain, à " + C.programme[0].heure : jours === 0 ? "C'est aujourd'hui" : "Merci d'avoir été là");

/* Prénom long : il rétrécit pour tenir sur l'écran */
function ajuster() {
  const t = $("prenom"); t.style.fontSize = "";
  const s = getComputedStyle(t.parentElement), place = t.parentElement.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), r = document.createRange(); r.selectNodeContents(t);
  const large = r.getBoundingClientRect().width;
  if (place > 0 && large > place) t.style.fontSize = Math.floor(parseFloat(getComputedStyle(t).fontSize) * place / large) + "px";
}
ajuster(); addEventListener("resize", ajuster); document.fonts.ready.then(ajuster); addEventListener("load", ajuster);

/* Programme : la flamme avance d'une étape à l'autre */
C.programme.forEach(p => {
  const li = el("li"), aide = el("div", null, "aide");
  li.append(el("p", p.heure, "heure"), el("h3", p.titre), el("p", p.lieu, "ou"), el("p", p.detail));
  if (p.contact) { const t = el("p", null, "guide"); t.append(el("b", p.contact.nom), " " + p.contact.accueil + "\u00a0: ", el("span", p.contact.numero)); li.append(t); }
  if (p.recherche) { const a = el("a", "Itinéraire", "btn plein"); a.href = versMaps(p.recherche); a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", "Itinéraire vers " + p.lieu); aide.append(a); }
  if (p.contact) { const a = el("a", "Appeler " + p.contact.nom, "btn trait"); a.href = "tel:" + p.contact.numero.replace(/[^+\d]/g, ""); aide.append(a); }
  if (aide.childElementCount) li.append(aide);
  $("etapes").append(li);
});
/* Un verre : des éclats rayonnent d'un point différent pour chaque don */
const svg = (tag, attrs, parent) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); parent.append(e); return e; };
function mosaique(hote, i) {
  const [cx, cy, n, pas] = [[50, 60, 12, 30], [0, 215, 26, 34], [50, 215, 22, 38], [50, 110, 10, 26], [100, 30, 28, 36], [50, -10, 24, 32], [0, 90, 20, 28]][i % 7];
  const s = svg("svg", { viewBox: "0 0 100 215", preserveAspectRatio: "none", "aria-hidden": "true" }, hote);
  let g = 97 + i * 31; const alea = () => (g = g * 16807 % 2147483647) / 2147483647; alea(); alea();
  for (let k = 0; k * pas < 250; k++) for (let j = 0; j < n; j++) {
    const a = (j + (k % 2) / 2) * 2 * Math.PI / n, b = a + 2 * Math.PI / n, p = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t)], c = [p(k * pas, a), p((k + 1) * pas, a), p((k + 1) * pas, b), p(k * pas, b)];
    if (c.every(q => q[0] < 0) || c.every(q => q[0] > 100) || c.every(q => q[1] < 0) || c.every(q => q[1] > 215)) continue;
    const t = alea(); svg("path", { d: "M" + c.map(q => q.map(v => v.toFixed(1)).join(" ")).join("L") + "Z", fill: t > .45 ? "#fff" : "#14082e", "fill-opacity": (Math.abs(t - .45) * .75).toFixed(2) }, s);
  }
}

/* Les sept dons : on touche un verre, le souhait se prépare dans la réponse */
const verres = C.dons.map((d, i) => {
  const b = el("button", null, "don"), t = el("span", null, "don-texte"); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.style.setProperty("--c", d.couleur);
  t.append(el("b", d.nom), el("span", d.sens)); const verre = el("i"); mosaique(verre, i); b.append(verre, t); $("rosace").append(b);
  const o = el("option", d.nom); o.value = d.souhait; $("don").append(o);
  b.addEventListener("click", () => { $("don").value = $("don").value === d.souhait ? "" : d.souhait; souhaiter(); $("choisi").scrollIntoView({ behavior: calme ? "auto" : "smooth", block: "nearest" }); });
  return b;
});
function souhaiter() {
  const v = $("don").value, d = C.dons.find(x => x.souhait === v);
  verres.forEach((b, i) => b.setAttribute("aria-pressed", String(C.dons[i] === d)));
  $("rosace").classList.toggle("un", Boolean(d)); $("verre").classList.toggle("allume", Boolean(d));
  if (d) { $("verre").replaceChildren(); mosaique($("verre"), C.dons.indexOf(d)); $("verre").style.setProperty("--c", d.couleur); }
  $("choisi").replaceChildren();
  if (d) { const l = el("a", "Lui envoyer ce souhait", "btn or"); l.href = "#reponse"; $("choisi").append(el("span", "Vous lui souhaitez " + d.souhait + "."), l); }
}
$("don").addEventListener("change", souhaiter); mosaique($("verre"), 0);

/* Lieu */
mettre("lieu-nom", C.lieu.nom); mettre("lieu-adresse", C.lieu.adresse); mettre("lieu-repere", C.lieu.repere);
$("itineraire").href = versMaps(C.lieu.recherche);
$("carte").src = "https://www.google.com/maps?q=" + encodeURIComponent(C.lieu.recherche) + "&z=14&hl=fr&output=embed";

/* Cadeaux */
async function copier(texte) {
  try { await navigator.clipboard.writeText(texte); return true; } catch {
    const t = el("textarea", texte); t.className = "vh"; document.body.append(t); t.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch {} t.remove(); return ok;
  }
}
C.cadeau.comptes.forEach(c => {
  const d = el("div"), g = el("div"), l = el("div", null, "liens");
  g.append(el("span", c.service + ", au nom de " + c.titulaire), el("strong", c.numero));
  if (/^https:\/\//.test(c.lien)) { const a = el("a", "Payer avec " + c.service, "btn plein"); a.href = c.lien; a.target = "_blank"; a.rel = "noopener noreferrer"; l.append(a); }
  const b = el("button", "Copier le numéro", "btn trait"); b.type = "button"; b.setAttribute("aria-label", "Copier le numéro " + c.service);
  b.addEventListener("click", async () => {
    const ok = await copier(c.numero.replace(/\s/g, ""));
    b.textContent = ok ? "Numéro copié" : "Copie impossible"; mettre("annonce", b.textContent);
    setTimeout(() => { b.textContent = "Copier le numéro"; }, 2500);
  });
  l.append(b); d.append(g, l); $("comptes").append(d);
});

const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Agenda (.ics : iPhone, Android, ordinateur) */
$("agenda").addEventListener("click", () => {
  const f = d => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, ""), s = t => t.replace(/([\\,;])/g, "\\$1");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Invitation//FR", "BEGIN:VEVENT", "UID:" + f(debut) + "@invitation", "DTSTAMP:" + f(Date.now()), "DTSTART:" + f(debut), "DTEND:" + f(fin), "SUMMARY:" + s("Confirmation " + dePrenom), "LOCATION:" + s(C.programme[0].lieu), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = el("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "confirmation.ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});

/* Réponse */
const form = $("formulaire"), CLE = "reponses-" + C.debut + C.noms;
const lire = () => { try { const r = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(r) ? r : []; } catch { return []; } };
let idReponse = null;
const erreur = (champs, id, t) => { mettre(id, t); champs.forEach(c => t ? c.setAttribute("aria-invalid", "true") : c.removeAttribute("aria-invalid")); };
const radios = [...form.elements.vient];
const vientOK = () => form.elements.vient.value !== "";
radios.forEach(r => r.addEventListener("change", () => { $("bloc-nombre").hidden = r.value === "non"; erreur(radios, "err-vient", ""); }));
$("nom").addEventListener("input", () => { if ($("nom").value.trim()) erreur([$("nom")], "err-nom", ""); });
const nouvelId = () => [...crypto.getRandomValues(new Uint8Array(16))].map(o => o.toString(16).padStart(2, "0")).join("");
/* Envoi au tableau en ligne. En cas d'échec, la réponse part par WhatsApp. */
async function envoyer(r) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
  try {
    const rep = await fetch(C.listeEnLigne, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...r, site_web: $("site_web").value }), signal: c.signal });
    return rep.ok && (await rep.json()).ok === true;
  } catch { return false; } finally { clearTimeout(t); }
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  if ($("envoyer").disabled) return;
  const nom = $("nom").value.trim();
  erreur([$("nom")], "err-nom", nom ? "" : "Écrivez votre nom pour que nous sachions qui répond.");
  erreur(radios, "err-vient", vientOK() ? "" : "Choisissez l'une des deux réponses.");
  if (!nom) return $("nom").focus();
  if (!vientOK()) return radios[0].focus();
  const vient = form.elements.vient.value === "oui";
  const r = { id: idReponse || (idReponse = nouvelId()), nom, vient, nombre: vient ? Number($("nombre").value) : 0, message: [$("don").value && "Je lui souhaite " + $("don").value + ".", $("message").value.trim()].filter(Boolean).join(" ") };
  let enregistre = false;
  if (C.listeEnLigne) {
    $("envoyer").disabled = true; mettre("envoyer", "Envoi en cours…");
    enregistre = await envoyer(r);
    $("envoyer").disabled = false; mettre("envoyer", "Envoyer ma réponse");
  } else try { localStorage.setItem(CLE, JSON.stringify([...lire().filter(x => x.id !== r.id), r])); } catch {}
  mettre("merci-titre", vient ? "Merci, " + nom : "Vous nous manquerez, " + nom);
  mettre("merci-texte", enregistre ? "Votre réponse est enregistrée."
    : (C.listeEnLigne ? "L'enregistrement n'a pas fonctionné. " : "Dernière étape. ") + "Envoyez votre réponse sur WhatsApp. Le message est déjà écrit.");
  mettre("merci-wa", enregistre ? "Prévenir aussi sur WhatsApp" : "Envoyer sur WhatsApp");
  $("merci-wa").className = "btn large " + (enregistre ? "trait" : "or");
  $("merci-wa").href = wa(C.whatsapp, (vient ? "Bonjour, c'est " + nom + ". Nous serons à la confirmation " + dePrenom + ". Nombre de personnes : " + r.nombre + "." : "Bonjour, c'est " + nom + ". Nous ne pourrons pas être à la confirmation " + dePrenom + ".") + (r.message ? "\n\n" + r.message : ""));
  form.hidden = true; $("merci").hidden = false; $("merci").focus();
  $("reponse").scrollIntoView({ behavior: calme ? "auto" : "smooth" });
});
$("modifier").addEventListener("click", () => { form.hidden = false; $("merci").hidden = true; $("nom").focus(); });

/* Vitrail : des éclats de verre rangés en cercles autour de la colombe */
{
  const v = $("vitrail"), defs = svg("defs", {}, v), clip = svg("clipPath", { id: "baies" }, defs), CX = 700, CY = 118;
  let graine = 11; const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
  const VERRES = [["#fff3c4", "#ffe28a"], ["#ffd24a", "#f9b91c", "#ffe07a"], ["#f26a1b", "#f9b91c", "#ff8f3a"], ["#e01a45", "#c40f38", "#f0395f"], ["#a3123f", "#d3123f", "#7d1fb0"], ["#1c46d1", "#2f63f2", "#6a2bc4"], ["#1f9fe0", "#1c46d1", "#0f7fc4"], ["#12a572", "#1f9fe0", "#0b8a5d"], ["#6a2bc4", "#1c46d1", "#8b3fe0"], ["#d3123f", "#6a2bc4", "#f26a1b"], ["#1c46d1", "#12a572", "#f9b91c"]];
  const R = [0, 78, 128, 184, 250, 326, 412, 510, 640, 820, 1050, 1420];
  const baies = [];
  for (let i = -7; i <= 7; i++) {
    const n = Math.abs(i), x = CX + i * 200 - 92, y = [0, 46, 112, 186, 226, 250, 262, 270][n];
    baies.push("M" + x + " 640V" + (y + 150) + "C" + x + " " + (y + 80) + " " + (x + 52) + " " + (y + 46) + " " + (x + 92) + " " + y + "C" + (x + 132) + " " + (y + 46) + " " + (x + 184) + " " + (y + 80) + " " + (x + 184) + " " + (y + 150) + "V640Z");
  }
  svg("path", { d: baies.join("") }, clip);
  const eclats = svg("g", { "clip-path": "url(#baies)", class: "eclats" }, v);
  for (let k = 0; k < R.length - 1; k++) {
    const n = [10, 14, 18, 22, 26, 30, 36, 42, 48, 54, 60][k], dec = (k % 2) * Math.PI / n;
    for (let j = 0; j < n; j++) {
      const a = dec + j * 2 * Math.PI / n, b = a + 2 * Math.PI / n, p = (r, t) => (CX + r * Math.cos(t)).toFixed(1) + " " + (CY + r * Math.sin(t)).toFixed(1);
      if (CY + R[k + 1] * Math.max(Math.sin(a), Math.sin(b)) < -20 || CY + R[k] * Math.min(Math.sin(a), Math.sin(b)) > 700) continue;
      const teinte = VERRES[k][Math.floor(alea() * VERRES[k].length)], m = (R[k] + R[k + 1]) / 2 + (alea() - .5) * 26;
      // Un éclat sur trois est coupé en deux
      const formes = k > 1 && alea() < .36 ? [[R[k], m], [m, R[k + 1]]] : [[R[k], R[k + 1]]];
      formes.forEach(([r1, r2], z) => {
        const e = svg("path", { d: "M" + p(r1, a) + "L" + p(r2, a) + "L" + p(r2, b) + "L" + p(r1, b) + "Z", fill: z ? VERRES[k][(j + 1) % VERRES[k].length] : teinte, class: "eclat" }, eclats);
        e.style.setProperty("--t", (k * .13 + alea() * .22).toFixed(2) + "s"); e.style.setProperty("--o", (.8 + alea() * .2).toFixed(2));
      });
    }
  }
  const col = svg("g", { transform: "translate(700 124) scale(.82)", class: "colombe" }, v);
  svg("path", { d: "M-9-6L-24-62L0-52L24-62L9-6Z" }, col);
  svg("path", { d: "M0-14C-18-44-58-56-98-42C-86-34-90-26-78-21C-80-11-66-7-58-5C-52 9-26 13-13 15L-8 38C-6 50 6 50 8 38L13 15C26 13 52 9 58-5C66-7 80-11 78-21C90-26 86-34 98-42C58-56 18-44 0-14Z" }, col);
  svg("path", { d: "M-13 15L0-14L13 15M-58-5L-20-20M58-5L20-20M-78-21L-32-32M78-21L32-32", class: "nervure" }, col);
  svg("path", { d: baies.join(""), class: "pierre" }, v);
}

/* Ouverture : on la passe si le lien mène déjà à une rubrique */
const voile = $("voile"), racine = document.documentElement, reste = [document.querySelector(".tete"), $("contenu"), document.querySelector("footer"), $("barre")];
const fermeture = o => { reste.forEach(e => { e.inert = o; }); racine.classList.toggle("ferme", o); };
function ouvrirInvitation() {
  if (voile.classList.contains("ouvert")) return;
  voile.classList.add("ouvert"); racine.classList.remove("avant"); document.body.classList.add("jour"); fermeture(false);
  setTimeout(() => { voile.hidden = true; }, calme ? 0 : 600);
}
if (location.hash) voile.hidden = true;
else { racine.classList.add("avant"); fermeture(true); $("ouvrir").focus({ preventScroll: true }); }
$("ouvrir").addEventListener("click", ouvrirInvitation);

/* En-tête et barre rapide */
let surAccueil = true, surReponse = false;
const barre = () => $("barre").classList.toggle("visible", !surAccueil && !surReponse);
new IntersectionObserver(es => { surAccueil = es[0].isIntersecting; barre(); }, { rootMargin: "-64px 0px 0px" }).observe($("accueil"));
new IntersectionObserver(es => { surReponse = es[0].isIntersecting; barre(); }, { rootMargin: "0px 0px -20%" }).observe($("reponse"));

const haut = () => document.body.classList.toggle("sur-accueil", scrollY < 40);
haut(); addEventListener("scroll", haut, { passive: true });

/* Mouvement au défilement */
const etapes = [...$("etapes").children], borne = v => Math.min(1, Math.max(0, v));
let prevu = false, attente = [];
const defiler = () => {
  prevu = false;
  const h = innerHeight, y = scrollY, c = $("course").getBoundingClientRect();
  const vus = [];
  if (attente.length) { const fin = y + h >= document.documentElement.scrollHeight - 4; attente.forEach(e => { if (fin || e.getBoundingClientRect().top < h * .88) vus.push(e); }); }
  if (!calme && y < h * 1.2) $("accueil").style.setProperty("--defile", y + "px");
  if (c.top < h && c.bottom > 0) {
    const couche = matchMedia("(min-width: 1101px)").matches;
    const p = couche ? borne((h * .75 - c.top) / (h * .55)) : borne((h * .5 - c.top) / c.height);
    $("course").style.setProperty("--p", p.toFixed(4));
    etapes.forEach((e, i) => { const r = e.getBoundingClientRect(); e.classList.toggle("faite", couche ? p >= i / etapes.length : c.top + p * c.height >= r.top + 10); });
  }
  vus.forEach(e => e.classList.add("la")); if (vus.length) attente = attente.filter(e => !vus.includes(e));
};
const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(defiler); } };
addEventListener("scroll", demander, { passive: true }); addEventListener("resize", demander); addEventListener("load", demander);
if (!calme) {
  const guetter = (choix, classe) => document.querySelectorAll(choix).forEach(e => { e.classList.add(classe); attente.push(e); });
  guetter(".mot h2, .programme h2, .frere-texte>*, .dons-tete>*, .don, .lieu h2, .cadeau h2, .reponse h2, #mot, .etapes li, .comptes>div, #formulaire>*, .pied>*", "monte"); guetter(".fenetre", "flotte");
}
defiler();

/* Menu mobile */
const menu = $("menu"), burger = $("burger");
const ouvrir = o => { menu.classList.toggle("ouvert", o); burger.setAttribute("aria-expanded", o); if (o) { $("fermer").focus(); } };
const estOuvert = () => menu.classList.contains("ouvert");
burger.addEventListener("click", () => ouvrir(true));
$("fermer").addEventListener("click", () => { ouvrir(false); burger.focus(); });
menu.addEventListener("click", e => { if (e.target.closest("a")) ouvrir(false); });
document.addEventListener("click", e => { if (estOuvert() && !menu.contains(e.target) && !burger.contains(e.target)) ouvrir(false); });
document.addEventListener("keydown", e => {
  if (!estOuvert()) return;
  if (e.key === "Escape") { ouvrir(false); burger.focus(); }
  if (e.key === "Tab") {
    const f = [...menu.querySelectorAll("button,a:not([hidden])")], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* Rubrique en cours */
const liens = [...menu.querySelectorAll("a")];
const vue = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(l => l.hash === "#" + e.target.id ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current")); }), { rootMargin: "-45% 0px -50%" });
document.querySelectorAll("main section").forEach(s => vue.observe(s));
}
