// ===== Small helpers =====
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage unavailable */ } },
};

// ===== Translations (English lives in the HTML, Italian here) =====
const IT = {
  "nav.about": "Chi sono",
  "nav.education": "Formazione",
  "nav.experience": "Esperienze",
  "nav.skills": "Competenze",
  "nav.projects": "Progetti",
  "nav.contact": "Contatti",
  "hero.hiring": "Cerco uno <b>stage</b> in IB e mercati dei capitali · <b>gen 2027</b>, Europa",
  "hero.hiringShort": "Cerco uno <b>stage</b> · gen 2027",
  "hero.eyebrow": "Milano → ora a Varsavia",
  "hero.lead": "Studente della Laurea Magistrale in Banking &amp; Finance all'<strong>Università Cattolica di Milano</strong>, in Erasmus alla <strong>Kozminski University</strong>. Appassionato di investment banking, mercati dei capitali e di tutto ciò che un buon modello può spiegare.",
  "hero.cta1": "Contattami",
  "chart.name": "Lorenzo Ferraioli S.p.A.<br />Borsa della Vita",
  "chart.hint": "Passa sui punti per vedere le tappe",
  "stats.cities": "città in cui ho studiato: Roma, Milano, Varsavia",
  "stats.bsc": "voto di laurea triennale, con lode",
  "stats.fs": "bilanci analizzati per la CFA Challenge",
  "about.title": "Chi sono",
  "about.badge": "Ora a Varsavia 🇵🇱",
  "about.lead": "Studente di finanza tra <strong>Milano</strong> e <strong>Varsavia</strong>, con l'obiettivo dell'<strong>investment banking</strong> e dei <strong>mercati dei capitali</strong>.",
  "about.now": "In questo momento",
  "about.h1.t": "Focus",
  "about.h1.d": "Investment banking (M&amp;A / ECM) e mercati dei capitali",
  "about.h2.t": "Strumenti",
  "about.h2.d": "Modellazione finanziaria, analisi quantitativa, valutazione del rischio",
  "about.h3.t": "Approccio",
  "about.h3.d": "Basato sui dati, orientato ai risultati, a mio agio in team multiculturali",
  "about.h4.t": "Side quest",
  "about.h4.d": "Programmo in R, Python e HTML / CSS / JS, come questo sito",
  "edu.title": "Formazione",
  "edu.k.date": "Set 2026 – Feb 2027 · Varsavia",
  "edu.k.role": "Semestre di scambio · #1 business school dell'Europa centro-orientale, #24 al mondo (FT 2026)",
  "edu.k.status": "In corso · Varsavia",
  "edu.courses": "Corsi principali",
  "edu.u.date": "2025 – 2027 · Milano",
  "edu.u.status": "In corso · prevista a set 2027",
  "edu.u.role": "Laurea Magistrale in Banking and Finance",
  "edu.s.date": "2022 – 2025 · Roma",
  "edu.s.role": "Laurea Triennale in Banca, Assicurazioni e Mercati Finanziari",
  "edu.s.status": "Laureato con 110/110 e lode",
  "edu.s.thesis": "Tesi: <em>“Catastrofi naturali, finanza e assicurazione: il ruolo dei Cat Bond nel nuovo contesto normativo italiano”</em>",
  "edu.s.read": "Leggi l'estratto",
  "exp.title": "Esperienze",
  "exp.cfa.desc": "Coautore di un report di equity research con <strong>target price e raccomandazione d'investimento</strong> su <strong>Industrie De Nora S.p.A.</strong> (Euronext Milan), nella competizione globale di valutazione d'azienda del CFA Institute.",
  "exp.cfa.l1": "Valutazione della società con DCF, multipli di mercato e transazioni comparabili",
  "exp.cfa.l2": "Analisi di oltre 10 bilanci, dei trend di settore e del posizionamento competitivo",
  "exp.cfa.l3": "Report e valutazione consegnati con scadenze strette, in un team universitario",
  "exp.rge.title": "Stagista in Contabilità e Amministrazione",
  "exp.rge.role": "RGE Associated · Agenzia assicurativa",
  "exp.rge.desc": "Un anno di stage in <strong>R.G.E. Associated</strong>, agenzia assicurativa, per una contabilità accurata e conforme.",
  "exp.rge.l1": "Tenuta della documentazione contabile, gestione delle fatture e riconciliazioni dei conti",
  "exp.rge.l2": "Supporto alla reportistica finanziaria periodica",
  "exp.rge.l3": "Supporto alla conformità contabile e regolamentare",
  "proj.title": "Progetti",
  "proj.rge.role": "Sito di R.G.E. Associated · Agenzia assicurativa",
  "proj.rge.desc": "Un tema WordPress su misura con le schede del personale e delle coperture, la sezione trasparenza IVASS, il badge degli orari in tempo reale e un <strong>simulatore della prova RUI</strong> con tutti i 1.758 quesiti ufficiali.",
  "proj.var.role": "Modello di rischio di mercato · Sapienza Università di Roma",
  "proj.var.desc": "Stima di <strong>VaR ed ES</strong> con metodo storico, parametrico e simulazione Monte Carlo. Costruzione delle distribuzioni di perdita di un portafoglio multi-asset e valutazione del rischio secondo gli standard regolamentari (VaR breach e moltiplicatori di Basilea).",
  "proj.var.k3": "Portafoglio",
  "proj.cars.role": "Caso d'investimento · Kozminski University",
  "proj.cars.desc": "Un cliente facoltoso dovrebbe investire il <strong>5% del portafoglio</strong> in auto d'epoca? Rendimenti, volatilità e correlazione dell'indice K500 contro S&amp;P 500 e inflazione (1994–2026), vendite ripetute di auto reali, fattori di prezzo e un modello di rendimento netto su un'asta reale.",
  "proj.cars.k1": "CAGR reale dal '94",
  "proj.cars.k2": "Corr. con S&amp;P 500",
  "proj.cars.k3": "Rend. netto / anno",
  "proj.read": "Leggi l'estratto",
  "proj.visit": "Visita il sito ↗",
  "proj.site.role": "Questo sito",
  "proj.site.desc": "Fatto a mano in HTML, CSS e JavaScript: grafico animato della carriera, barra dei titoli di borsa, switch IT/EN e tema chiaro/scuro. Nessun framework, ospitato su GitHub Pages.",
  "proj.code": "Codice sorgente ↗",
  "skills.title": "Competenze",
  "skills.fin": "Finanza",
  "skills.tech": "Tecnologia",
  "skills.lang": "Lingue",
  "skills.soft": "Soft skill",
  "skills.s1": "Capacità analitiche",
  "skills.s2": "Problem solving",
  "skills.s3": "Lavoro di squadra",
  "skills.s4": "Leadership",
  "skills.s5": "Gestione del tempo",
  "skills.s6": "Capacità relazionali",
  "skills.s7": "Gestione clienti (CRM)",
  "skills.s8": "Comunicazione",
  "skills.certs": "Certificazioni",
  "skills.c.rui": "Idoneità RUI · Sezioni A e B",
  "skills.c.excel": "Modellazione finanziaria avanzata",
  "skills.c.bmc": "✓ certificazione BMC",
  "skills.c.py": "progetto VaR &amp; Expected Shortfall",
  "skills.native": "Madrelingua",
  "skills.elem": "Base",
  "int.title": "Lontano dai fogli Excel",
  "int.scout": "Scout",
  "int.football": "Calcio",
  "int.travel": "Viaggi",
  "int.cooking": "Cucina",
  "int.hint": "Tocca una card per una curiosità",
  "int.f1": "⛺ 14 anni nell'AGESCI: so montare una tenda sotto la pioggia e un DCF sotto scadenza.",
  "int.f2": "⚽ Il calcio mi ha insegnato che anche le migliori strategie hanno bisogno di gioco di squadra.",
  "int.f3": "✈️ Roma, Milano, Varsavia… il mio portafoglio di città è ben diversificato.",
  "int.f4": "🍝 Regola numero uno: la pasta non si spezza. Mai. È un vincolo di bilancio non negoziabile.",
  "label.logo": "Lorenzo Ferraioli, torna su",
  "label.main": "Principale",
  "label.theme": "Cambia tema",
  "label.chart": "Un grafico di borsa scherzoso della carriera di Lorenzo",
  "label.chartSvg": "Grafico della carriera",
  "label.stats": "Numeri chiave",
  "label.sections": "Sezioni",
  "label.toTop": "Torna su",
  "label.close": "Chiudi",
  "contact.title": "Parliamo di finanza (o di pasta)",
  "footer.clock": "a Varsavia",
  "footer.cv": "Apri il CV",
  "footer.close": "LRNZ chiude a <b class=\"mono\">110,00 ▲</b>",
  "footer.thanks": "Grazie della visita 🦅",
  "contact.text": "<strong>Cerco uno stage</strong> in Investment Banking (M&amp;A / ECM) o Capital Markets <strong>da gennaio 2027</strong>, principalmente in Europa e con <strong>disponibilità a trasferirmi</strong>. E sono sempre pronto per una bella chiacchierata sui mercati.",
};

const EN_FACTS = {
  "int.f1": "⛺ 14 years in AGESCI: I can pitch a tent in the rain and a DCF under a deadline.",
  "int.f2": "⚽ Football taught me that even the best strategy needs teamwork.",
  "int.f3": "✈️ Rome, Milan, Warsaw… my portfolio of cities is well diversified.",
  "int.f4": "🍝 Rule number one: never break the spaghetti. It's a hard budget constraint.",
};

const original = new Map($$("[data-i18n]").map((el) => [el, el.innerHTML]));
const originalLabels = new Map($$("[data-i18n-label]").map((el) => [el, el.getAttribute("aria-label")]));
let lang = store.get("lang") === "it" ? "it" : "en";

function t(key) {
  if (lang === "it" && IT[key]) return IT[key];
  return EN_FACTS[key] ?? null;
}

function applyLang() {
  document.documentElement.lang = lang;
  for (const [el, html] of original) {
    el.innerHTML = lang === "it" && IT[el.dataset.i18n] ? IT[el.dataset.i18n] : html;
  }
  for (const [el, label] of originalLabels) {
    el.setAttribute("aria-label", lang === "it" && IT[el.dataset.i18nLabel] ? IT[el.dataset.i18nLabel] : label);
  }
  $("#lang").textContent = lang === "it" ? "EN" : "IT";
}

$("#lang").addEventListener("click", () => {
  lang = lang === "it" ? "en" : "it";
  store.set("lang", lang);
  applyLang();
});

// ===== Theme =====
// Follows the device (light/dark) automatically; the button sets a manual override,
// and picking the same theme as the device goes back to automatic.
const themeBtn = $("#theme");
const deviceLight = matchMedia("(prefers-color-scheme: light)");
const deviceTheme = () => (deviceLight.matches ? "light" : "dark");
const currentTheme = () => document.documentElement.dataset.theme || deviceTheme();
function renderTheme() {
  themeBtn.textContent = currentTheme() === "light" ? "🌙" : "☀️";
}
function applyTheme(choice) {
  if (choice) document.documentElement.dataset.theme = choice;
  else delete document.documentElement.dataset.theme;
  renderTheme();
}
applyTheme(store.get("themeChoice"));
themeBtn.addEventListener("click", () => {
  const next = currentTheme() === "light" ? "dark" : "light";
  const choice = next === deviceTheme() ? "" : next;
  store.set("themeChoice", choice);
  applyTheme(choice);
});
deviceLight.addEventListener("change", renderTheme);

// ===== Ticker tape =====
const tickers = [
  ["UCSC", "MSC", "+banking & finance", "up"],
  ["SAPZ", "110L", "+10%", "up"],
  ["DCF", "✓", "+value", "up"],
  ["CATB", "BOND", "+thesis", "up"],
  ["WAW", "🇵🇱", "+exchange", "up"],
  ["COFFEE", "∞", "+42%", "up"],
  ["SLEEP", "6.5h", "-1.2%", "down"],
  ["PASTA", "100g", "+al dente", "up"],
  ["DENORA", "BUY?", "+research", "up"],
  ["SCOUT", "14Y", "+estote parati", "up"],
];
const tickerHtml = tickers
  .map(([sym, px, chg, dir]) => `<span>${sym} ${px}<b class="${dir}">${dir === "up" ? "▲" : "▼"} ${chg}</b></span>`)
  .join("");
$("#ticker").innerHTML = tickerHtml + tickerHtml; // duplicated for a seamless loop

// ===== Career chart =====
const milestones = [
  { x: 0, y: 20, en: "<b>2020</b> · Joined GitHub as LoryTheHawk 🦅", it: "<b>2020</b> · Mi iscrivo a GitHub come LoryTheHawk 🦅" },
  { x: 1, y: 38, en: "<b>Sep 2022</b> · Start B.Sc. at Sapienza + internship at RGE Associated", it: "<b>Set 2022</b> · Inizio triennale alla Sapienza + stage in RGE Associated" },
  { x: 2, y: 52, en: "<b>Nov 2024</b> · CFA Research Challenge on De Nora", it: "<b>Nov 2024</b> · CFA Research Challenge su De Nora" },
  { x: 3, y: 74, en: "<b>Sep–Oct 2025</b> · Start M.Sc. at UCSC + B.Sc. 110/110 cum laude 🎓", it: "<b>Set–Ott 2025</b> · Inizio magistrale in Cattolica + laurea 110/110 e lode 🎓" },
  { x: 4, y: 88, en: "<b>Sep 2026</b> · Exchange semester at Kozminski, Warsaw 🇵🇱", it: "<b>Set 2026</b> · Semestre di scambio alla Kozminski, Varsavia 🇵🇱" },
  { x: 5, y: 100, en: "<b>Next</b> · Investment banking & capital markets? 🚀", it: "<b>Prossimamente</b> · Investment banking e mercati dei capitali? 🚀" },
];
function drawChart() {
  const W = 400, H = 200, padL = 8, padR = 12, padT = 14, padB = 22;
  const maxX = milestones.length - 1;
  const px = (x) => padL + (x / maxX) * (W - padL - padR);
  const py = (y) => H - padB - (y / 100) * (H - padT - padB);

  // Add some deterministic "market noise" between milestones
  const pts = [];
  milestones.forEach((m, i) => {
    pts.push([px(m.x), py(m.y)]);
    const next = milestones[i + 1];
    if (!next) return;
    for (let s = 1; s < 6; s++) {
      const f = s / 6;
      const noise = Math.sin((i + 1) * 7.3 + s * 2.1) * 6;
      pts.push([px(m.x + f), py(m.y + (next.y - m.y) * f + noise)]);
    }
  });

  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const line = $("#line");
  line.setAttribute("d", d);
  line.style.setProperty("--len", Math.ceil(line.getTotalLength()));
  $("#area").setAttribute("d", `${d} L${px(maxX)},${H - padB} L${px(0)},${H - padB} Z`);

  const years = ["2020", "2022", "2024", "2025", "2026", "→"];
  $("#grid").innerHTML = [25, 50, 75]
    .map((y) => `<line x1="0" x2="${W}" y1="${py(y)}" y2="${py(y)}" />`)
    .join("") + years.map((yr, i) => `<text x="${px(i)}" y="${H - 4}" text-anchor="middle">${yr}</text>`).join("");

  $("#dots").innerHTML = milestones
    .map((m, i) => `<circle class="dot" tabindex="0" r="5.5" cx="${px(m.x)}" cy="${py(m.y)}" data-i="${i}" style="animation-delay:${0.4 + i * 0.35}s" />`)
    .join("");

  $$(".dot").forEach((dot) => {
    const show = () => { $("#tip").innerHTML = milestones[dot.dataset.i][lang]; };
    dot.addEventListener("mouseenter", show);
    dot.addEventListener("focus", show);
    dot.addEventListener("click", show);
  });
}
drawChart();

// Animated "share price"
let price = 0;
const target = 110.0;
const priceEl = $("#price");
const tick = setInterval(() => {
  price += (target - price) * 0.08 + Math.random() * 0.6;
  if (price >= target - 0.5) { price = target; clearInterval(tick); }
  priceEl.textContent = price.toFixed(2);
}, 40);

// ===== "Currently" typing line in About =====
const NOW = {
  en: ["studying M&A and alternative investments in Warsaw 🇵🇱", "building valuation models in Excel 📊", "learning Python for finance 🐍", "improving this website 👨‍💻"],
  it: ["studio M&A e investimenti alternativi a Varsavia 🇵🇱", "costruisco modelli di valutazione in Excel 📊", "imparo Python per la finanza 🐍", "miglioro questo sito 👨‍💻"],
};
const typedEl = $("#typed");
let nowIdx = 0, charIdx = 0, deleting = false, typedLang = lang;
function typeLoop() {
  if (typedLang !== lang) { typedLang = lang; charIdx = 0; deleting = false; }
  const phrases = NOW[lang];
  const text = [...phrases[nowIdx % phrases.length]];
  charIdx += deleting ? -1 : 1;
  typedEl.textContent = text.slice(0, charIdx).join("");
  let delay = deleting ? 25 : 55;
  if (!deleting && charIdx >= text.length) { deleting = true; delay = 1800; }
  else if (deleting && charIdx <= 0) { deleting = false; nowIdx++; delay = 300; }
  setTimeout(typeLoop, delay);
}
if (matchMedia("(prefers-reduced-motion: reduce)").matches) typedEl.textContent = NOW[lang][0];
else typeLoop();

// ===== Count-up stats & skill bars on scroll =====
function countUp(el) {
  const end = parseFloat(el.dataset.count);
  const dec = Number(el.dataset.dec || 0);
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / 1400, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (end * eased).toFixed(dec) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

$$(".section, .stats").forEach((el) => el.classList.add("reveal"));

const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const el = entry.target;
    el.classList.add("is-visible");
    $$("[data-count]", el).forEach(countUp);
    $$(".bar", el).forEach((bar) => bar.querySelector("i").style.setProperty("--w", bar.dataset.level + "%"));
    io.unobserve(el);
  }
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => io.observe(el));

// ===== Interests fun facts =====
$$(".interest").forEach((card) => {
  card.addEventListener("click", () => {
    $$(".interest").forEach((c) => c.classList.toggle("is-active", c === card));
    $("#fact").textContent = t(card.dataset.fact);
  });
});

// ===== Extract dialogs (thesis, projects) =====
$$("[data-open-dialog]").forEach((btn) => {
  btn.addEventListener("click", () => $("#" + btn.dataset.openDialog).showModal());
});
$$("dialog.thesis").forEach((dlg) => {
  dlg.addEventListener("click", (e) => {
    // close on the ✕ / back buttons or on a click on the backdrop
    if (e.target.closest("[data-close]") || e.target === dlg) dlg.close();
  });
});

// ===== Easter egg: click the logo and the hawk flies =====
$("#hawk").addEventListener("click", (e) => {
  e.preventDefault();
  const flyer = $("#flyer");
  flyer.classList.remove("is-flying");
  void flyer.offsetWidth; // restart the animation
  flyer.classList.add("is-flying");
  scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

$("#year").textContent = new Date().getFullYear();

// ===== Footer: local time in Warsaw =====
const clockEl = $("#clock");
const warsawTime = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", hour: "2-digit", minute: "2-digit" });
const tickClock = () => { clockEl.textContent = warsawTime.format(new Date()); };
tickClock();
setInterval(tickClock, 15000);

// ===== Floating "back to top" button =====
const toTop = $("#toTop");
// On wider screens the button would sit on top of the footer's CV button, so it steps aside there
let footerInView = false;
const toggleToTop = () => toTop.classList.toggle("is-visible", scrollY > 700 && !(footerInView && innerWidth > 640));
new IntersectionObserver(([entry]) => { footerInView = entry.isIntersecting; toggleToTop(); }).observe($(".footer__bottom"));
addEventListener("scroll", toggleToTop, { passive: true });
toTop.addEventListener("click", (e) => {
  e.preventDefault();
  scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
toggleToTop();

// ===== Mobile menu: sections in a glass panel =====
const nav = $(".nav");
const menuBtn = $("#menuBtn");
const setMenu = (open) => { nav.classList.toggle("is-open", open); menuBtn.setAttribute("aria-expanded", open); };
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); } });
document.addEventListener("click", (e) => { if (!nav.contains(e.target)) setMenu(false); });

// ===== Desktop: once the bar scrolls away, it docks as a small pill top-right =====
let navEnd = 0;
const measureNav = () => { if (!nav.classList.contains("is-compact")) navEnd = nav.offsetTop + nav.offsetHeight; };
const dock = () => {
  measureNav();
  const compact = innerWidth > 900 && scrollY > navEnd;
  if (compact === nav.classList.contains("is-compact")) return;
  if (compact) document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + 12 + "px");
  else setMenu(false);
  nav.classList.toggle("is-compact", compact);
};
addEventListener("scroll", dock, { passive: true });
addEventListener("resize", dock);
dock();

// ===== Tab bar (phones): mark the section in view =====
const tabs = $$(".tabbar a");
const tabFor = (id) => tabs.find((a) => a.getAttribute("href") === "#" + id);
const tabObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    tabs.forEach((a) => a.removeAttribute("aria-current"));
    tabFor(e.target.id)?.setAttribute("aria-current", "true");
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => tabObserver.observe(s));
// ===== Phones: dots under each swipeable row of cards =====
$$(".timeline, #experience .grid2, .projects").forEach((row) => {
  const cards = [...row.children];
  const dots = document.createElement("div");
  dots.className = "dots";
  dots.setAttribute("aria-hidden", "true");
  dots.innerHTML = cards.map(() => "<i></i>").join("");
  row.after(dots);
  // a row with no link or button inside must still be reachable to scroll it with the keyboard
  if (!row.querySelector("a, button")) {
    row.tabIndex = 0;
    row.setAttribute("role", "group");
    row.setAttribute("aria-labelledby", row.closest("section").querySelector("h2 [data-i18n]").id ||= row.closest("section").id + "-title");
  }
  const mark = () => {
    const step = cards[1].offsetLeft - cards[0].offsetLeft || 1;
    const i = Math.round(row.scrollLeft / step);
    [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
  };
  row.addEventListener("scroll", mark, { passive: true });
  addEventListener("resize", mark);
  mark();
});
applyLang();
