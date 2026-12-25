import { api, streamChat, getStatus } from "../api.js";
import { esc, toast, kr, sheet, fmtDate } from "../util.js";
import { md } from "../render.js";
import { I } from "../icons.js";
import { openWriter } from "./write.js";

const SUGGEST = [
  "Forklar Range, Span og Zero med et eksempel",
  "Hvordan virker en d/p-celle på en lukket tank?",
  "Forklar forskjellen på Pt100 og termoelement",
  "Når må jeg bruke nullpunktforskyvning?",
  "Gi meg en tank-oppgave å øve på",
  "Hvilken strømningsmåler passer for seig væske?",
];

export default async function chat(view, chatId) {
  const status = await getStatus();
  let current = chatId ? await api(`/chats/${chatId}`).catch(() => null) : null;
  let busy = false;

  view.innerHTML = `
    <div class="chat">
      <div class="row between" style="margin-bottom:8px">
        <div><div class="eyebrow">Lærer</div><h1 class="title" style="font-size:26px">${current ? esc(current.title) : "Ny samtale"}</h1></div>
        <div class="row"><button class="btn small" data-hist>Tidligere</button><a class="btn small" href="#/laerer" data-new>${I.plus} Ny</a></div>
      </div>
      <div class="chat-log"></div>
      <div class="chat-input">
        <button class="btn icon" data-write title="Skriv for hånd">${I.pen}</button>
        <textarea rows="1" placeholder="Spør om et tema, eller lim inn en oppgave …"></textarea>
        <button class="btn icon accent" data-send title="Send">${I.send}</button>
      </div>
      <div class="cost" style="margin-top:6px;text-align:right" data-cost>${status.mock ? "Demo-modus" : `≈ ${kr(status.estimates.chat.nok)} per svar (første svar i en økt ≈ ${kr(status.estimates.chat.nokKald)})`}</div>
    </div>`;
  const log = view.querySelector(".chat-log");
  const ta = view.querySelector("textarea");

  function draw() {
    const msgs = current?.messages || [];
    log.innerHTML = msgs.length ? msgs.map((m) => msgHtml(m.role, m.role === "user" ? m.shown || m.content : m.content)).join("")
      : `<div class="empty" style="text-align:left;padding-top:10px">
          <p class="lead">Spør om hva som helst fra pensum (kap. 7–11). Læreren forklarer ett tema om gangen: kort forklaring, skisse, eksempel og et kontrollspørsmål til deg. Står du fast på en oppgave, får du hint i trinn.</p>
          <div class="suggest">${SUGGEST.map((s) => `<button class="btn small" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>
        </div>`;
    log.scrollTop = log.scrollHeight;
  }
  draw();

  const autosize = () => { ta.style.height = "auto"; ta.style.height = Math.min(180, ta.scrollHeight) + "px"; };
  ta.addEventListener("input", autosize);
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !matchMedia("(pointer: coarse)").matches) { e.preventDefault(); send(); } });
  view.querySelector("[data-send]").addEventListener("click", () => send());
  view.querySelector("[data-new]").addEventListener("click", (e) => { e.preventDefault(); location.hash = "#/laerer?ny=" + Date.now(); });
  log.addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (b) send(b.dataset.s); });
  view.querySelector("[data-write]").addEventListener("click", () => openWriter({
    key: "draft:chat", mode: "text", title: "Skriv spørsmålet eller svaret ditt for hånd. Trykk «Les teksten» når du er ferdig.",
    onText: (txt) => { ta.value = (ta.value ? ta.value + "\n\n" : "") + txt; autosize(); ta.focus(); },
  }));
  view.querySelector("[data-hist]").addEventListener("click", async () => {
    const list = await api("/chats");
    const s = sheet(`<div class="sheet-head"><h2>Tidligere samtaler</h2><button class="btn icon ghost" data-close>${I.close}</button></div>
      <div class="list">${list.map((c) => `<a class="item" href="#/laerer/${c.id}" data-close><div class="grow"><div>${esc(c.title)}</div><div class="meta">${fmtDate(c.updated || c.created)} · ${c.antall} meldinger</div></div><button class="btn icon ghost" data-del="${c.id}">${I.trash}</button></a>`).join("") || `<div class="empty">Ingen samtaler ennå</div>`}</div>`);
    s.el.addEventListener("click", async (e) => {
      const d = e.target.closest("[data-del]");
      if (!d) return;
      e.preventDefault(); e.stopPropagation();
      await api(`/chats/${d.dataset.del}`, { method: "DELETE" });
      d.closest(".item").remove();
    });
  });

  async function send(text, context) {
    text = (text ?? ta.value).trim();
    if (!text || busy) return;
    busy = true;
    ta.value = ""; autosize();
    current ||= { messages: [] };
    current.messages.push({ role: "user", content: text });
    draw();
    const el = document.createElement("div");
    el.className = "msg assistant";
    el.innerHTML = `<div class="who">Lærer</div><div class="body md"><span class="thinking"><i></i><i></i><i></i></span></div>`;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    const body = el.querySelector(".body");
    let acc = "", raf = null;
    const paint = () => { raf = null; body.innerHTML = md(acc); log.scrollTop = log.scrollHeight; };
    await streamChat({ chatId: current.id, message: text, context }, {
      onStart: (d) => { if (!current.id) { current.id = d.chatId; history.replaceState(null, "", `#/laerer/${d.chatId}`); } },
      onText: (d) => { acc += d; if (!raf) raf = requestAnimationFrame(paint); },
      onDone: (d) => {
        paint();
        current.messages.push({ role: "assistant", content: acc });
        const c = d.cost;
        view.querySelector("[data-cost]").textContent = c?.demo ? "Demo-modus" : `Siste svar: ${kr(c?.nok || 0)}${c?.tokens?.cacheLes ? " (notatene hentet fra cache)" : ""}`;
      },
      onError: (err) => { body.innerHTML = `<span class="bad">${esc(err)}</span>`; current.messages.pop(); toast(err, true); },
    }).catch((e) => { body.innerHTML = `<span class="bad">${esc(e.message)}</span>`; });
    busy = false;
  }

  // Startet fra «Spør læreren» etter en retting eller en oppgave
  const seed = sessionStorage.getItem("mt_chat_seed");
  if (seed && !chatId) {
    sessionStorage.removeItem("mt_chat_seed");
    const { context, message } = JSON.parse(seed);
    send(message, context);
  }
}

function msgHtml(role, content) {
  return `<div class="msg ${role}"><div class="who">${role === "user" ? "Deg" : "Lærer"}</div><div class="body md">${md(content)}</div></div>`;
}
