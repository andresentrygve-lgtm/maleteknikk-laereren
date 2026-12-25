export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let toastTimer;
export function toast(msg, err = false) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.className = "show" + (err ? " err" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = ""), err ? 5000 : 2600);
}

export const kr = (nok) => (nok < 0.01 ? "< 1 øre" : nok < 1 ? `${Math.round(nok * 100)} øre` : `${nok.toFixed(2).replace(".", ",")} kr`);
export const pct = (x) => (x == null ? "–" : `${Math.round(x)} %`);
export const fmtNum = (x, d = 2) => (isFinite(x) ? Number(x.toFixed(d)).toLocaleString("nb-NO", { maximumFractionDigits: d }) : "–");
export const todayStr = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
export const fmtDate = (s, opts = { weekday: "short", day: "numeric", month: "short" }) => new Date(s.length === 10 ? s + "T12:00:00" : s).toLocaleDateString("nb-NO", opts);
export const TEMA_NAVN = { kalibrering: "Nøyaktighet og kalibrering", kommunikasjon: "HART og signaler", trykk: "Trykk", niva: "Nivå", temperatur: "Temperatur", stromning: "Gjennomstrømning", tank: "Tank-case" };

export function sheet(html, { onClose } = {}) {
  const bg = document.createElement("div");
  bg.className = "sheet-bg";
  bg.innerHTML = `<div class="sheet">${html}</div>`;
  let open = true;
  const onHash = () => close();
  const onKey = (e) => { if (e.key === "Escape" && bg === document.querySelector(".sheet-bg:last-of-type")) close(); };
  const close = () => {
    if (!open) return;
    open = false;
    bg.remove();
    removeEventListener("hashchange", onHash);
    removeEventListener("keydown", onKey);
    onClose?.();
  };
  // Et vindu skal aldri bli hengende når du går til en annen side
  addEventListener("hashchange", onHash);
  addEventListener("keydown", onKey);
  bg.addEventListener("click", (e) => { if (e.target === bg || e.target.closest("[data-close]")) close(); });
  document.body.appendChild(bg);
  return { el: bg.firstElementChild, close };
}

export function barClass(p) { return p == null ? "" : p >= 70 ? "ok" : p >= 40 ? "warn" : "bad"; }
export const hashQuery = () => new URLSearchParams((location.hash.split("?")[1]) || "");
