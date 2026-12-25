import { I } from "./icons.js";
import { katexReady } from "./render.js";
import { toast } from "./util.js";
import { loadFigures } from "./figures.js";

const NAV = [
  ["#/", "I dag", I.home],
  ["#/laerer", "Lærer", I.chat],
  ["#/oppgaver", "Oppgaver", I.tasks],
  ["#/prove", "Prøve", I.exam],
  ["#/kort", "Kort", I.cards],
  ["#/formler", "Formler", I.formula],
  ["#/skisser", "Skisser", I.image, "only-wide"],
  ["#/fremgang", "Fremgang", I.chart, "only-wide"],
  ["#/innstillinger", "Mer", I.settings],
];

const ROUTES = [
  [/^#?\/?$/, () => import("./views/home.js")],
  [/^#\/laerer(?:\/(.+))?$/, () => import("./views/chat.js")],
  [/^#\/oppgaver$/, () => import("./views/tasks.js")],
  [/^#\/oppgave\/([^/]+)$/, () => import("./views/task.js")],
  [/^#\/prove(?:\/(.+))?$/, () => import("./views/exam.js")],
  [/^#\/kort(?:\/(.+))?$/, () => import("./views/cards.js")],
  [/^#\/formler$/, () => import("./views/formulas.js")],
  [/^#\/skisser(?:\/(.+))?$/, () => import("./views/sketches.js")],
  [/^#\/fremgang$/, () => import("./views/progress.js")],
  [/^#\/plan$/, () => import("./views/progress.js")],
  [/^#\/notat\/(.+)$/, () => import("./views/notat.js")],
  [/^#\/innstillinger$/, () => import("./views/settings.js")],
  [/^#\/login$/, () => import("./views/login.js")],
];

function renderNav() {
  const nav = document.getElementById("nav");
  nav.innerHTML = `<div class="brand">Måleteknikk</div>` + NAV.map(([h, t, icon, cls]) => `<a href="${h}" class="${cls || ""}" data-h="${h}">${icon}<span>${t}</span></a>`).join("") ;
}
function markNav() {
  const h = location.hash || "#/";
  document.querySelectorAll("#nav a").forEach((a) => {
    const base = a.dataset.h;
    a.classList.toggle("active", base === "#/" ? h === "#/" || h === "" : h.startsWith(base) || (base === "#/oppgaver" && h.startsWith("#/oppgave/")) || (base === "#/innstillinger" && (h.startsWith("#/notat") || h.startsWith("#/skisser") || h.startsWith("#/fremgang") || h.startsWith("#/plan")) && innerWidth <= 760));
  });
}

let current = null;
async function route() {
  const h = (location.hash || "#/").split("?")[0];
  // Nytt view-element for hver side, så gamle hendelseslyttere ikke henger igjen
  const old = document.getElementById("view");
  const view = old.cloneNode(false);
  old.replaceWith(view);
  markNav();
  for (const [re, load] of ROUTES) {
    const m = h.match(re);
    if (!m) continue;
    try {
      current?.destroy?.();
      const [mod] = await Promise.all([load(), loadFigures()]);
      window.scrollTo(0, 0);
      current = (await mod.default(view, ...m.slice(1).map((x) => (x ? decodeURIComponent(x) : x)))) || null;
    } catch (e) {
      console.error(e);
      view.innerHTML = `<div class="empty">${e.message}</div>`;
      if (!/Logg inn/.test(e.message)) toast(e.message, true);
    }
    return;
  }
  location.hash = "#/";
}

renderNav();
await katexReady();
window.addEventListener("hashchange", route);
route();

// Service worker gir offline-skall når appen kjøres over https (f.eks. via Tailscale).
if ("serviceWorker" in navigator && window.isSecureContext) navigator.serviceWorker.register("/sw.js").catch(() => {});
