document.documentElement.classList.add("js");

const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
});

// 지금 읽는 항목을 메뉴에 표시하고, 언어를 바꿔도 같은 항목으로 이동
const sections = [...document.querySelectorAll("section")];
const langs = [...document.querySelectorAll(".langs a")].map((a) => [a, a.getAttribute("href")]);
function sync() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? sections.at(-1) : sections.filter((s) => s.getBoundingClientRect().top < innerHeight * 0.35).at(-1);
  for (const a of nav.children) {
    if (current && a.hash === "#" + current.id) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
  for (const [a, href] of langs) a.href = href + (current ? "#" + current.id : "");
}
addEventListener("scroll", sync, { passive: true });
addEventListener("resize", sync);
sync();
