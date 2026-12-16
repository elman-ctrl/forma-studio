const projects = [
  [
    "Canopy House",
    "Austin",
    "Residential",
    2025,
    318,
    "1600585154340-be6161a56a0c",
    "Two low wings wrap a mature tree. A glazed living room connects the sheltered courtyard to the garden.",
  ],
  [
    "The Fold",
    "Valencia",
    "Commercial",
    2024,
    4820,
    "1518005020951-eccb494ad742",
    "A curved facade frames a patch of sky. Recessed glazing tempers the afternoon light on the upper floors.",
  ],
  [
    "Ash & Stone",
    "Copenhagen",
    "Interiors",
    2025,
    126,
    "1600607687920-4e2a09cf159d",
    "A concrete wall anchors an open dining space. Warm oak partitions conceal storage along the circulation route.",
  ],
  [
    "Linea Villa",
    "Marbella",
    "Residential",
    2023,
    360,
    "1613490493576-7fde63acd811",
    "Deep roof edges shade a sequence of terraces that extend the living spaces to the pool.",
  ],
  [
    "Frame Office",
    "Berlin",
    "Commercial",
    2024,
    715,
    "1497366754035-f200968a6e72",
    "Steel-framed partitions bring daylight into the corridor while separating meeting rooms from shared desks.",
  ],
  [
    "Still Life",
    "Lisbon",
    "Interiors",
    2023,
    98,
    "1600210492486-724fe5c67fb0",
    "A reading room for two collectors pairs a gallery wall with low seating and uninterrupted garden views.",
  ],
  [
    "Offset House",
    "Melbourne",
    "Residential",
    2022,
    254,
    "1600047509807-ba8f99d2cdde",
    "A timber upper floor projects over the entrance. The staggered volumes separate bedrooms from the spaces below.",
  ],
  [
    "North Exchange",
    "Chicago",
    "Commercial",
    2021,
    9800,
    "1511818966892-d7d671e672a2",
    "Stepped office floors open views across the city. A common lobby connects three vertical cores.",
  ],
  [
    "Loft 09",
    "Oslo",
    "Interiors",
    2022,
    143,
    "1600566753086-00f18fb6b3ea",
    "An open stair divides a double-height living space without interrupting the view through the apartment.",
  ],
].map(([name, city, type, year, area, photo, text], i) => ({
  name,
  city,
  type,
  year,
  area,
  src: "photos/" + photo + ".jpg",
  text,
  i,
  slug: name.toLowerCase().replaceAll(" ", "-"),
}));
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
function bookmark(p) {
  return (
    '<button class="mark" data-save="' +
    p.i +
    '" aria-label="Save ' +
    p.name +
    '" aria-pressed="' +
    saved.has(p.i) +
    '">' +
    (saved.has(p.i) ? "♥" : "♡") +
    "</button>"
  );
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
          `<article><a href="#project/${p.slug}"><div><img loading="lazy" src="${p.src}" alt=""></div><h3>${p.name} <span class="arrow" aria-hidden="true">→</span></h3><span>${p.city} · ${p.year}</span></a>${bookmark(p)}</article>`,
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
    ? `<img src="${p.src}" alt="${p.name}"><div><small>${p.type} / ${p.city} / ${p.year} / ${p.area} m²</small><h2 id="title">${p.name}</h2><p>${p.text}</p>${bookmark(p)}</div>`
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
      localStorage.setItem("forma-saved", JSON.stringify([...saved]));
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
