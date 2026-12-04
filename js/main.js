// ---------- Idioma (PT/EN) ----------
const root = document.documentElement;
let LANG = localStorage.getItem("lang") || (navigator.language.startsWith("pt") ? "pt" : "en");
function setLang(l) {
  LANG = l;
  root.dataset.lang = l;
  root.lang = l === "pt" ? "pt-BR" : "en";
  document.querySelector("#lang .flag").textContent = l === "pt" ? "🇧🇷" : "🇺🇸";
  const cv = l === "pt" ? "assets/cv-pt.pdf" : "assets/cv-en.pdf";
  document.getElementById("cv").href = cv;
  document.getElementById("cv2").href = cv;
  localStorage.setItem("lang", l);
}
document.getElementById("lang").addEventListener("click", () => setLang(LANG === "pt" ? "en" : "pt"));
setLang(LANG);

// ---------- Artigos do AWS Builder Center (lista abaixo da pesquisa) ----------
const ARTICLES = [
  {
    url: "https://builder.aws.com/content/3MyD8Ger9bI25UO3EdvcyCEK4dn/is-your-aws-connection-post-quantum-i-checked",
    title: "Is your AWS connection post-quantum? I checked",
    pt: "Testei quais endpoints públicos da AWS já negociam TLS pós-quântico (ML-KEM) e o que isso muda para quem está começando.",
    en: "I tested which AWS public endpoints already negotiate post-quantum TLS (ML-KEM) and what it means for beginners."
  },
  {
    url: "https://builder.aws.com/content/3JcL7lOr6KHcftTmwMynQryrlFL/lock-the-front-door-three-iam-settings-every-new-aws-account-needs",
    title: "Lock the front door: three IAM settings every new AWS account needs",
    pt: "Três configurações de IAM para fazer antes de qualquer outra coisa numa conta AWS nova.",
    en: "Three IAM settings to apply before anything else in a brand-new AWS account."
  },
  {
    url: "https://builder.aws.com/content/3JOHNBsRgAQQ4cBN6Dndue5sZgH/silence-is-not-health-what-a-9-hour-outage-taught-me-about-cloudwatch-alarms",
    title: "Silence is not health: what a 9-hour outage taught me about CloudWatch alarms",
    pt: "O que uma queda de 9 horas me ensinou: ausência de alarme não quer dizer que está tudo bem.",
    en: "What a 9-hour outage taught me: no alarm firing doesn't mean everything is fine."
  }
];
document.getElementById("art-list").innerHTML = ARTICLES.map((a) =>
  `<div class="art reveal"><a href="${a.url}" target="_blank" rel="noopener">${a.title}</a><p><span lang="pt">${a.pt}</span><span lang="en">${a.en}</span></p></div>`
).join("");

// ---------- Boot (uma vez por sessão, como no site do Paolo) ----------
const BOOT = [
  "Initializing AlanVeras.exe...",
  "Loading cloud modules...",
  "[OK] AWS Cloud: CONNECTED",
  "[OK] Linux & Docker: RUNNING",
  "[OK] AWS Student Builder Group: ONLINE",
  "Establishing secure connection...",
  "[OK] IAM: LEAST PRIVILEGE",
  "Verifying credentials...",
  "[OK] Access: GRANTED",
  "",
  "System ready. Welcome."
];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const boot = document.getElementById("boot");
if (sessionStorage.getItem("boot-complete") || reduced) {
  boot.remove();
} else {
  const out = document.getElementById("boot-lines");
  const bar = document.querySelector(".boot-progress i");
  let i = 0;
  const tick = setInterval(() => {
    if (i < BOOT.length) {
      const l = BOOT[i++];
      const d = document.createElement("div");
      d.innerHTML = l.startsWith("[OK]") ? `<span class="ok">[OK]</span>${l.slice(4)}` : l.startsWith("System") ? `<span class="hl">${l}</span>` : (l || "&nbsp;");
      out.appendChild(d);
      bar.style.width = (i / BOOT.length) * 100 + "%";
    } else {
      clearInterval(tick);
      setTimeout(() => { boot.classList.add("done"); sessionStorage.setItem("boot-complete", "1"); setTimeout(() => boot.remove(), 600); }, 500);
    }
  }, 150);
  boot.addEventListener("click", () => { clearInterval(tick); boot.classList.add("done"); sessionStorage.setItem("boot-complete", "1"); });
}

// ---------- Nav com fundo ao rolar ----------
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 20), { passive: true });

// ---------- Reveal ao rolar ----------
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el, k) => { el.style.transitionDelay = (k % 3) * 0.08 + "s"; io.observe(el); });

// ---------- Easter eggs ----------
const toast = (msg) => { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2500); };
// triplo clique no subtítulo: glitch mode
let clicks = 0, timer;
document.getElementById("egg").addEventListener("click", () => {
  clicks++; clearTimeout(timer);
  if (clicks >= 3) {
    clicks = 0; root.classList.add("glitch");
    toast("⚡ GLITCH MODE ACTIVATED");
    setTimeout(() => root.classList.remove("glitch"), 3000);
  } else timer = setTimeout(() => (clicks = 0), 1000);
});
// rolar até o fim: o bule aparece
addEventListener("scroll", () => {
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) document.getElementById("teapot").classList.add("show");
}, { passive: true });

console.log("%c>_ AlanVeras", "color:#ff9900;font:700 16px monospace");
console.log("%cDica: clique 3x no subtítulo laranja. / Hint: triple-click the orange subtitle.", "color:#6b6b6b");
