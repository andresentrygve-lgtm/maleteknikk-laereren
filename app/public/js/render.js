// Markdown + LaTeX (KaTeX) + SVG-skisser → trygg HTML.
import { marked } from "/vendor/marked.js";
import DOMPurify from "/vendor/purify.js";
import { figById, figHtml } from "./figures.js";

marked.setOptions({ gfm: true, breaks: true });

function katexHtml(tex, display) {
  if (!window.katex) return `<code>${tex.replace(/</g, "&lt;")}</code>`;
  try {
    return window.katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: "ignore", trust: false, output: "html" });
  } catch {
    return `<code>${tex.replace(/</g, "&lt;")}</code>`;
  }
}

function svgImg(svg) {
  // Rens SVG-en og vis den som <img> – da kan den aldri kjøre skript.
  const clean = DOMPurify.sanitize(svg, { USE_PROFILES: { svg: true, svgFilters: true } });
  if (!clean.includes("<svg")) return "";
  const withNs = clean.includes("xmlns=") ? clean : clean.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  return `<span class="sketch"><img alt="Skisse" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(withNs)}"></span>`;
}

export function md(src) {
  if (!src) return "";
  const store = [];
  const keep = (html) => `%%KTX${store.push(html) - 1}%%`;
  let s = String(src);
  // 1) SVG-kodeblokker og rå <svg>
  s = s.replace(/```svg\s*([\s\S]*?)```/g, (_, svg) => keep(svgImg(svg)));
  s = s.replace(/<svg[\s\S]*?<\/svg>/g, (svg) => keep(svgImg(svg)));
  // 1b) Ferdige skisser fra arkene: [[fig:id]]
  s = s.replace(/\[\[fig:([\w-]+)\]\]/g, (_, id) => (figById(id) ? keep(figHtml(figById(id))) : ""));
  // 2) Kodeblokker beholdes urørt
  s = s.replace(/```[\s\S]*?```/g, (m) => keep(DOMPurify.sanitize(marked.parse(m))));
  // 3) Matematikk
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => keep(katexHtml(tex.trim(), true)));
  s = s.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => keep(katexHtml(tex.trim(), true)));
  s = s.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => keep(katexHtml(tex.trim(), false)));
  s = s.replace(/\$(?!\s)((?:\\\$|[^$\n])+?)\$/g, (_, tex) => keep(katexHtml(tex, false)));
  // 4) Markdown → HTML, rens, og sett inn det vi tok vare på
  let html = DOMPurify.sanitize(marked.parse(s));
  html = html.replace(/%%KTX(\d+)%%/g, (_, i) => store[Number(i)]);
  return html;
}

// Bare matematikk i en kort tekst (ingen avsnitt)
export function mdInline(src) {
  const h = md(src);
  return h.replace(/^<p>([\s\S]*)<\/p>\s*$/, "$1");
}

// KaTeX lastes med defer; vent til det er klart før første tegning.
export function katexReady() {
  return new Promise((res) => {
    if (window.katex) return res();
    const t = setInterval(() => { if (window.katex) { clearInterval(t); res(); } }, 30);
    setTimeout(() => { clearInterval(t); res(); }, 4000);
  });
}
