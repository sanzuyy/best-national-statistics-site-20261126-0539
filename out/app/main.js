// Router and boot. Hash routes only, no network: the whole site is
// static files, so navigation is a hash change plus a re-render.

import { VIEWS } from "./views.js";

const NAV = [
  { route: "home", label: "Overview", path: "#/" },
  { route: "economy", label: "Economy", path: "#/economy" },
  { route: "people", label: "People", path: "#/people" },
  { route: "compare", label: "Compare ASEAN", path: "#/compare" },
  { route: "sources", label: "Sources", path: "#/sources" },
];

let sortKey = "gdp";
let sortDir = "desc";

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  return parts[0] || "home";
}

function renderNav(active) {
  return NAV.map(
    (n) =>
      `<a href="${n.path}"${n.route === active ? ' aria-current="page"' : ""}>${n.label}</a>`,
  ).join("");
}

function render() {
  const route = parseHash();
  const view = VIEWS[route] || VIEWS.home;
  const app = document.getElementById("app");
  app.innerHTML = view(route === "compare" ? sortKey : undefined, sortDir);
  const nav = document.getElementById("nav");
  if (nav) nav.innerHTML = renderNav(VIEWS[route] ? route : "home");
  window.scrollTo(0, 0);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button.sort");
  if (!button) return;
  const key = button.getAttribute("data-sort");
  if (key === sortKey) {
    sortDir = sortDir === "desc" ? "asc" : "desc";
  } else {
    sortKey = key;
    sortDir = key === "name" ? "asc" : "desc";
  }
  render();
});

window.addEventListener("hashchange", render);
render();
