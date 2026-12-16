import { projects } from "../data/projects";
import { bookmark } from "../lib/bookmark";
import { storeSaved } from "../services/storage";
const $ = (s) => document.querySelector(s);
let active = 0,
  category = "All",
  onlySaved = false,
  saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem("forma-saved") || "[]"));
} catch {}
const dialog = $("dialog");
function feature(n) {
  active = (n + projects.length) % projects.length;
  const p = projects[active];
  $("#cover").src = p.src;
  $("#cover").alt = p.name;
  $("h1").textContent = p.name;
  $("#meta").textContent = p.city + "    /    " + p.year;
  $("#count").textContent = "0" + (active + 1) + "   —   09";
}
function render() {
  $("#saved").textContent = "Saved (" + saved.size + ")";
  $("#saved").setAttribute("aria-pressed", String(onlySaved));
  $("#filters")
    .querySelectorAll("button")
    .forEach((el) =>
      el.setAttribute(
        "aria-pressed",
        String(el.textContent === category && !onlySaved),
      ),
    );
  const query = $("input").value.trim().toLowerCase();
  const rows = projects.filter(
    (p) =>
      (onlySaved
        ? saved.has(p.i)
        : category === "All" || p.type === category) &&
      [p.name, p.city, p.year].join(" ").toLowerCase().includes(query),
  );
  $("#gallery").innerHTML =
    rows
      .map(
        (p) =>
          `<article><a href="#project/${p.slug}"><div><img loading="lazy" src="${p.src}" alt=""></div><h3>${p.name} <span class="arrow" aria-hidden="true">→</span></h3><span>${p.city} · ${p.year}</span></a>${bookmark(p, saved)}</article>`,
      )
      .join("") ||
    '<p>No matches. <button id="reset">Show all projects</button></p>';
}
function route() {
  const p = projects.find((p) => location.hash === "#project/" + p.slug);
  if (!p && location.hash !== "#studio") {
    dialog.close();
    return;
  }
  $("#detail").innerHTML = p
    ? `<img src="${p.src}" alt="${p.name}"><div><small>${p.type} / ${p.city} / ${p.year} / ${p.area} m²</small><h2 id="title">${p.name}</h2><p>${p.text}</p>${bookmark(p, saved)}</div>`
    : '<div><small>Architecture & interiors</small><h2 id="title">Forma Studio</h2><p>A fictional design practice exploring light, materials and the relationship between buildings and their surroundings.</p><p>This independent frontend study pairs nine imagined briefs with illustrative photography from Unsplash. Your saved projects stay in this browser.</p></div>';
  if (!dialog.open) dialog.showModal();
}
for (const type of ["All", "Residential", "Commercial", "Interiors"]) {
  const button = document.createElement("button");
  button.textContent = type;
  button.onclick = () => {
    category = type;
    onlySaved = false;
    render();
  };
  $("#filters").append(button);
}
document.onclick = (e) => {
  const b = e.target.closest("[data-save]");
  if (b) {
    const i = Number(b.dataset.save);
    if (saved.has(i)) saved.delete(i);
    else saved.add(i);
    try {
      storeSaved(saved);
    } catch {}
    render();
    if (dialog.open) route();
    const focus = (dialog.open ? dialog : $("#gallery")).querySelector(
      '[data-save="' + i + '"]',
    );
    (focus || $("#saved")).focus({ preventScroll: true });
  }
  if (e.target.id === "reset") {
    onlySaved = false;
    category = "All";
    $("input").value = "";
    render();
  }
};
$("#layout").onclick = (e) => {
  e.target.textContent = $("#gallery").classList.toggle("list")
    ? "⊞ Grid view"
    : "☰ List view";
};
$("#saved").onclick = () => {
  onlySaved = !onlySaved;
  $("input").value = "";
  render();
  $("#work").scrollIntoView();
};
$("input").oninput = render;
$("#next").onclick = () => feature(active + 1);
$("#prev").onclick = () => feature(active - 1);
$("#explore").onclick = () =>
  (location.hash = "project/" + projects[active].slug);
$("#about").onclick = () => (location.hash = "studio");
$("#close").onclick = () => dialog.close();
dialog.onclose = () => {
  if (/^#(project\/|studio)/.test(location.hash))
    history.replaceState(null, "", location.pathname + location.search);
};
window.onhashchange = route;
feature(0);
render();
route();

document.body.dataset.ready = "true";
