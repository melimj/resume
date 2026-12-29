// node build.mjs            시안 빌드 (확인 필요 항목을 노란색으로 표시)
// node build.mjs --release  공개용 빌드 (확인 필요 항목이 남아 있으면 중단)
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { facts, pages } from "./content.mjs";

const release = process.argv.includes("--release");
const langs = Object.keys(pages);
const sections = ["about", "work", "results", "skills", "education", "contact"];
const strings = (v) => (typeof v === "string" ? [v] : Object.values(v).flatMap(strings));

if (release) {
  const open = langs.flatMap((l) => strings(pages[l]).flatMap((s) => [...s.matchAll(/\[\[(.*?)\]\]/g)].map((m) => `${l}: ${m[1]}`)));
  if (facts.fujitsuStart === null) open.push("facts.fujitsuStart");
  if (facts.email === null) open.push("facts.email");
  if (open.length) {
    console.error("확인이 필요한 항목이 남아 있어 중단했습니다.\n- " + open.join("\n- "));
    process.exit(1);
  }
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const t = (s) => esc(s).replace(/\[\[(.*?)\]\]/g, "<mark>$1</mark>");

const FROM = 2014, TO = 2027;
const at = (ym) => { const [y, m] = ym.split("-").map(Number); return ((y + (m - 1) / 12 - FROM) / (TO - FROM)) * 100; };
const bar = (label, start, end, cls = "", extra = "") =>
  `<li><span class="bar-label">${t(label)}</span><span class="track"><span class="bar ${cls}" style="left:${at(start).toFixed(2)}%;width:${(at(end) - at(start)).toFixed(2)}%"></span>${extra}</span></li>`;

// 이름 옆 선 위에 앉은 구름 (클라우드 이행). 선의 높이는 y=104
const cloud = `<svg class="cloud" viewBox="0 0 164 128" aria-hidden="true">
<g class="legs"><path d="M66 100v17M98 100v17"/><path class="shoes" d="M61 119h6M97 119h6"/></g>
<g class="puff"><circle cx="44" cy="74" r="29"/><circle cx="80" cy="50" r="40"/><circle cx="120" cy="71" r="32"/><rect x="15" y="66" width="137" height="38" rx="19"/></g>
<g class="cheeks"><ellipse cx="57" cy="75" rx="7.5" ry="4.8"/><ellipse cx="107" cy="75" rx="7.5" ry="4.8"/></g>
<g class="eyes"><ellipse cx="68" cy="63" rx="3.8" ry="5"/><ellipse cx="96" cy="63" rx="3.8" ry="5"/></g>
<path class="smile" d="M75 72q7 7.5 14 0"/>
</svg>`;

// 이행 완료 시점에서 퍼져 나가는 선
const rays = `<svg class="rays" viewBox="0 0 800 600" aria-hidden="true"><linearGradient id="ray" gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="0"><stop offset=".3" stop-color="#b55e22"/><stop offset=".6" stop-color="#ffe6d2"/><stop offset=".8" stop-color="#ffe6d2" stop-opacity="0"/></linearGradient><g stroke="url(#ray)">${Array.from({ length: 15 }, (_, i) => `<line x1="640" y1="600" x2="${170 + i * 45}" y2="0"/>`).join("")}</g></svg>`;

function chart(c) {
  const years = Array.from({ length: TO - FROM }, (_, i) => FROM + i);
  return `<figure class="chart">
<figcaption>${t(c.caption)}</figcaption>
<ul>
${bar(c.grad, "2014-04", "2017-04", "study")}
${bar(c.pay, "2017-07", "2023-01")}
${bar(c.auth, "2021-01", "2025-01")}
${bar(c.card, facts.fujitsuStart ?? "2025-01", "2027-01", facts.fujitsuStart ? "now" : "now unsure", `<span class="cutover" style="left:${at("2026-06").toFixed(2)}%">${rays}</span>`)}
</ul>
<div class="axis" aria-hidden="true">${years.map((y) => `<span>${y}</span>`).join("")}</div>
<p class="cutover-note">${t(c.cutover)}</p>
</figure>`;
}

const row = (id, p, body) => `<section id="${id}"><h2>${t(p.nav[id])}</h2><div class="body">${body}</div></section>`;

function page(lang) {
  const p = pages[lang];
  const email = facts.email === null ? "<mark>email</mark>" : `<a class="mail" href="mailto:${esc(facts.email)}">${esc(facts.email)}</a>`;
  const shown = sections.filter((s) => s !== "contact" || facts.email !== "");
  const body = {
    about: () => p.about.map((x) => `<p>${t(x)}</p>`).join(""),
    work: () => p.jobs.map((j) => `<article><div class="side"><p class="period">${t(j.period)}</p><h3>${t(j.company)}</h3>
<dl>${j.meta.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join("")}</dl></div>
<div class="main"><p class="project">${t(j.project)}</p><ul>${j.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul></div></article>`).join(""),
    results: () => p.results.map(([h, x]) => `<article><h3>${t(h)}</h3><p>${t(x)}</p></article>`).join(""),
    skills: () => `<table><thead><tr>${p.skillHead.map((h) => `<th scope="col">${t(h)}</th>`).join("")}</tr></thead><tbody>${p.skills.map(([a, b, c]) => `<tr><th scope="row">${t(a)}</th><td>${t(b)}</td><td>${t(c)}</td></tr>`).join("")}</tbody></table><p class="note">${t(p.skillNote)}</p>`,
    education: () => p.education.map(([d, h, x]) => `<article>${d ? `<p class="period">${t(d)}</p>` : ""}<h3>${t(h)}</h3><p>${t(x)}</p></article>`).join(""),
    contact: () => `<p>${t(p.contact)}</p><p>${email}</p>`,
  };
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${release ? "" : '<meta name="robots" content="noindex">'}
${langs.map((l) => `<link rel="alternate" hreflang="${l}" href="../${l}/">`).join("\n")}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700&family=M+PLUS+2:wght@400;500;700&family=Gothic+A1:wght@400;500;700&display=swap">
<link rel="stylesheet" href="../style.css">
</head>
<body>
<a class="skip" href="#main">${t(p.skip)}</a>
<header class="top">
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">${t(p.menu)}</button>
<nav id="nav">${shown.map((s) => `<a href="#${s}">${t(p.nav[s])}</a>`).join("")}</nav>
<div class="langs">${langs.map((l) => `<a href="../${l}/" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="page"' : ""}>${pages[l].label}</a>`).join("")}</div>
</header>
<main id="main">
<div class="hero"><div class="name"><h1>${t(p.name)}</h1>${cloud}</div><p class="lead">${t(p.lead)}</p>
${chart(p.chart)}</div>
${shown.map((s) => row(s, p, body[s]())).join("\n")}
</main>
<script src="../site.js"></script>
</body>
</html>
`;
}

for (const l of langs) {
  mkdirSync(`docs/${l}`, { recursive: true });
  writeFileSync(`docs/${l}/index.html`, page(l));
}
writeFileSync("docs/index.html", `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(pages.ja.title)}</title>
<script>var l=(navigator.language||"ja").slice(0,2);location.replace((${JSON.stringify(langs)}.indexOf(l)<0?"ja":l)+"/"+location.hash)</script></head>
<body>${langs.map((l) => `<p><a href="${l}/">${pages[l].label}</a></p>`).join("")}</body></html>
`);
writeFileSync("docs/.nojekyll", "");
for (const f of ["style.css", "site.js"]) copyFileSync(`src/${f}`, `docs/${f}`);
console.log(release ? "공개용 빌드 완료: docs/" : "시안 빌드 완료: docs/");
