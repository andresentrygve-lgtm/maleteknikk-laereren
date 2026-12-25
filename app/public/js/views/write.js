// Skrivefelt i fullskjerm + «Les og rett»: tolkning → du kontrollerer → retting.
import { Writer } from "../canvas.js";
import { I } from "../icons.js";
import { api, getStatus } from "../api.js";
import { esc, toast, sheet, kr, $ } from "../util.js";
import { md } from "../render.js";
import { getDraft, setDraft, delDraft } from "../idb.js";
import { compressFile, compressImage, imageTokens } from "../image.js";
import { gradeHtml, costLine, questionHtml } from "../components.js";

const COLORS = ["#f2f3f5", "#3d9bff", "#ff9f43", "#34d399"];

/**
 * Åpner skrivefeltet.
 * opts: { key, task, delIds, mode: "grade" | "text" | "exam", title, onGraded(attempt), onText(text), onClose(), examSessionId }
 */
export async function openWriter(opts) {
  const { key, task, delIds } = opts;
  const status = await getStatus().catch(() => null);
  const draft = (await getDraft(key)) || {};
  // Bilder lagres i kladden også, så de ikke forsvinner hvis du lukker skrivefeltet.
  const photos = (draft.photos || []).map((p) => ({ ...p })); // { dataUrl, data, mediaType, w, h, rotate, orig }
  const savePhotos = () => setDraft(key, { pages: writer.pages, photos: photos.map(({ source, ...p }) => p), updated: Date.now() });

  document.body.classList.add("fullscreen");
  const root = document.createElement("div");
  root.className = "writer";
  const est = status?.estimates?.lesOgRett?.nok;
  const actionLabel = opts.mode === "text" ? "Les teksten" : opts.mode === "exam" ? "Lagre" : "Les og rett";
  root.innerHTML = `
    <div class="wtop">
      <button class="btn icon" data-a="close" title="Lukk">${I.back}</button>
      <span class="sep"></span>
      <button class="btn icon tool on" data-tool="pen" title="Penn">${I.pen}</button>
      <button class="btn icon tool" data-tool="eraser" title="Viskelær">${I.eraser}</button>
      ${COLORS.map((c, i) => `<span class="dot ${i === 0 ? "on" : ""}" data-color="${c}" style="background:${c}" title="Farge"></span>`).join("")}
      <div class="seg" style="flex:none"><button data-w="2.2">Tynn</button><button class="on" data-w="3.2">Normal</button><button data-w="5">Tykk</button></div>
      <span class="sep"></span>
      <button class="btn icon" data-a="undo" title="Angre">${I.undo}</button>
      <button class="btn icon" data-a="redo" title="Gjør om">${I.redo}</button>
      <span class="sep"></span>
      <button class="btn icon" data-a="zout" title="Zoom ut">${I.minus}</button>
      <button class="btn icon" data-a="zin" title="Zoom inn">${I.plus}</button>
      <button class="btn icon" data-a="fit" title="Tilpass bredde">${I.fit}</button>
      <span class="sep"></span>
      <button class="btn small" data-a="page">${I.page} Ny side</button>
      <button class="btn small" data-a="clear">${I.trash} Tøm side</button>
      <button class="btn small" data-a="mode" title="Hvordan du tegner">${I.hand} <span class="mode-label"></span></button>
    </div>
    ${task ? `<div class="question collapsed">${questionHtml(task, delIds)}</div>` : opts.title ? `<div class="question">${esc(opts.title)}</div>` : ""}
    <div class="stage"><div class="pageinfo"></div><div class="hint-mode"></div></div>
    <div class="wbottom">
      <div class="grow photos"></div>
      <label class="btn" title="Ta bilde av et ark">${I.camera} Foto<input type="file" accept="image/*" capture="environment" hidden multiple></label>
      <button class="btn accent" data-a="go">${I.scan} ${actionLabel}${est && opts.mode !== "text" && opts.mode !== "exam" ? ` <span class="tiny" style="opacity:.7">≈ ${kr(est)}</span>` : ""}</button>
    </div>`;
  document.body.appendChild(root);

  const stage = $(".stage", root);
  let saveTimer;
  const writer = new Writer(stage, {
    pages: draft.pages,
    onChange: (pages) => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => setDraft(key, { pages, photos: photos.map(({ source, ...p }) => p), updated: Date.now() }), 400);
    },
    onView: (p, n) => { $(".pageinfo", root).textContent = `SIDE ${p + 1} / ${n}`; },
    onMode: () => updateMode(),
    onToast: (m) => toast(m),
  });

  function updateMode() {
    const m = writer.inputMode;
    const label = m === "pen" ? "Bare penn" : m === "finger" ? "Finger tegner" : writer.penSeen ? "Auto: penn" : "Auto: finger";
    $(".mode-label", root).textContent = label;
    $(".hint-mode", root).textContent = (m === "pen" || (m === "auto" && writer.penSeen))
      ? "Penn tegner · fingre ruller og zoomer"
      : "Én finger tegner · to fingre ruller/zoomer · to-finger-trykk angrer";
  }
  updateMode();

  // ---- verktøylinje ----
  root.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-tool],[data-color],[data-w],[data-a]");
    if (!t) return;
    if (t.dataset.tool) {
      writer.tool = t.dataset.tool;
      root.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("on", b === t));
    } else if (t.dataset.color) {
      writer.color = t.dataset.color; writer.tool = "pen";
      root.querySelectorAll("[data-color]").forEach((b) => b.classList.toggle("on", b === t));
      root.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("on", b.dataset.tool === "pen"));
    } else if (t.dataset.w) {
      writer.width = Number(t.dataset.w);
      root.querySelectorAll("[data-w]").forEach((b) => b.classList.toggle("on", b === t));
    } else {
      const a = t.dataset.a;
      if (a === "close") close();
      else if (a === "undo") writer.undo();
      else if (a === "redo") writer.redo();
      else if (a === "zin") writer.zoomBy(1.25);
      else if (a === "zout") writer.zoomBy(0.8);
      else if (a === "fit") writer.fitWidth();
      else if (a === "page") writer.addPage();
      else if (a === "clear") { writer.clearPage(); toast("Siden er tømt – trykk angre for å få den tilbake"); }
      else if (a === "mode") {
        const order = ["auto", "pen", "finger"];
        writer.inputMode = order[(order.indexOf(writer.inputMode) + 1) % 3];
        localStorage.setItem("mt_inputMode", writer.inputMode);
        updateMode();
        toast(writer.inputMode === "pen" ? "Bare penn tegner (Apple Pencil). Fingre ruller." : writer.inputMode === "finger" ? "Én finger/kapasitiv penn tegner. To fingre ruller." : "Automatisk: penn hvis den finnes, ellers finger.");
      } else if (a === "go") go();
    }
  });
  const q = $(".question", root);
  q?.addEventListener("click", () => q.classList.toggle("collapsed"));

  // ---- foto ----
  const fileInput = root.querySelector('input[type=file]');
  fileInput.addEventListener("change", async () => {
    for (const f of fileInput.files) {
      try { const c = await compressFile(f); photos.push({ ...c, rotate: 0, orig: c.dataUrl }); } catch (e) { toast(e.message, true); }
    }
    fileInput.value = "";
    renderPhotos(); savePhotos();
  });
  function renderPhotos() {
    const el = $(".photos", root);
    el.innerHTML = photos.map((p, i) => `<div class="ph"><img src="${p.dataUrl}" data-rot="${i}" title="Trykk for å rotere"><button data-del="${i}">×</button></div>`).join("") || `<span class="muted small">${opts.mode === "exam" ? "Skriv svaret ditt. Det lagres automatisk." : "Skriv på arket, eller ta bilde av et papirark."}</span>`;
  }
  $(".photos", root).addEventListener("click", (e) => {
    const del = e.target.closest("[data-del]");
    const rot = e.target.closest("[data-rot]");
    if (del) { photos.splice(Number(del.dataset.del), 1); renderPhotos(); savePhotos(); }
    else if (rot) {
      const p = photos[Number(rot.dataset.rot)];
      p.rotate = (p.rotate + 90) % 360;
      const img = new Image();
      img.onload = () => { const { source, ...c } = compressImage(img, { rotate: p.rotate }); Object.assign(p, c); renderPhotos(); savePhotos(); };
      img.src = p.orig || p.dataUrl;
    }
  });
  renderPhotos();

  let closed = false;
  async function close({ keepDraft = true } = {}) {
    if (closed) return;
    closed = true;
    // Lagre siste strek med en gang (ikke vent på forsinket lagring)
    if (saveTimer && keepDraft) { clearTimeout(saveTimer); await setDraft(key, { pages: writer.pages, photos: photos.map(({ source, ...p }) => p), updated: Date.now() }); }
    clearTimeout(saveTimer);
    writer.destroy();
    root.remove();
    document.body.classList.remove("fullscreen");
    opts.onClose?.();
  }

  // ---- Les og rett ----
  async function collectImages() {
    const pages = await writer.exportPages();
    return [...pages, ...photos.map(({ data, mediaType, w, h }) => ({ data, mediaType, w, h }))];
  }

  async function go() {
    if (opts.mode === "exam") { close(); return; }
    const images = await collectImages();
    if (!images.length) { toast("Skriv noe eller ta et bilde først", true); return; }
    if (images.length > 6) { toast("Maks 6 sider om gangen", true); return; }
    const s = sheet(`<div class="sheet-head"><div><div class="eyebrow">Steg 1 av 2</div><h2>Leser håndskriften …</h2></div><span class="spinner"></span></div>
      <p class="muted small">${images.length} bilde(r), ca. ${Math.round(imageTokens(images) / 100) / 10}k bildetokens.</p>`);
    let read;
    try {
      read = await api("/read", { body: { images: images.map(({ data, mediaType }) => ({ data, mediaType })), taskId: task?.id, delIds } });
    } catch (e) { s.close(); toast(e.message, true); return; }
    showInterpretation(s, read, images);
  }

  function showInterpretation(s, read, images) {
    const tr = read.transcription;
    const free = !task && opts.mode !== "text";
    s.el.innerHTML = `
      <div class="sheet-head"><div><div class="eyebrow">Steg 1 av 2 · Sjekk tolkningen</div><h2>Slik leste jeg det du skrev</h2></div><button class="btn icon ghost" data-close>${I.close}</button></div>
      ${tr.usikre_steder?.length ? `<div class="banner">Usikkert: ${tr.usikre_steder.map(esc).join(" · ")}</div>` : ""}
      <div class="split">
        <div>
          <div class="row between"><span class="eyebrow">Tolkning</span><div class="seg"><button class="on" data-v="prev">Vis</button><button data-v="edit">Rediger</button></div></div>
          <div class="card md preview" style="margin-top:10px">${md(tr.tekst)}</div>
          <textarea class="edit" rows="14" style="display:none;margin-top:10px">${esc(tr.tekst)}</textarea>
          <p class="tiny muted">Rediger hvis noe er lest feil. Formler skrives som $...$ (LaTeX).</p>
        </div>
        <div>
          <div class="eyebrow">Skisser</div>
          <div class="stack" style="margin-top:10px">${(tr.skisser.length ? tr.skisser : [{ beskrivelse: "" }]).map((sk, i) => `<textarea class="sk" rows="3" placeholder="Beskriv skissen (f.eks. tank med d/p-celle, HP i bunn, LP i topp)">${esc(sk.beskrivelse)}</textarea>`).join("")}</div>
          <details style="margin-top:12px"><summary class="muted small">Se bildene som ble sendt</summary><div class="stack" style="margin-top:8px">${images.map((im) => `<img src="data:${im.mediaType};base64,${im.data}" style="border-radius:8px;border:1px solid var(--line)">`).join("")}</div></details>
          ${free ? `<label class="field" style="margin-top:14px"><span>Hva er oppgaven?</span><textarea class="qtext" rows="3" placeholder="Skriv eller lim inn oppgaveteksten, så retter jeg mot den"></textarea></label>` : ""}
        </div>
      </div>
      <div class="row between" style="margin-top:20px">
        ${costLine([read.cost])}
        <div class="row">
          <button class="btn" data-close>Avbryt</button>
          <button class="btn accent" data-next>${opts.mode === "text" ? "Bruk teksten" : "Rett nå"}${opts.mode === "text" ? "" : ` <span class="tiny" style="opacity:.7">≈ ${kr((status?.estimates?.lesOgRett?.nok || 0.5) * 0.85)}</span>`}</button>
        </div>
      </div>`;
    const ta = $(".edit", s.el), pv = $(".preview", s.el);
    s.el.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
      const edit = b.dataset.v === "edit";
      s.el.querySelectorAll("[data-v]").forEach((x) => x.classList.toggle("on", x === b));
      ta.style.display = edit ? "" : "none"; pv.style.display = edit ? "none" : "";
      if (!edit) pv.innerHTML = md(ta.value);
    }));
    $("[data-next]", s.el).addEventListener("click", async () => {
      const answerText = ta.value.trim();
      const sketches = [...s.el.querySelectorAll(".sk")].map((x) => x.value.trim()).filter(Boolean);
      if (opts.mode === "text") {
        const txt = answerText + (sketches.length ? `\n\n*Skisse:* ${sketches.join(" / ")}` : "");
        s.close(); close(); opts.onText?.(txt); return;
      }
      const question = $(".qtext", s.el)?.value.trim();
      s.el.innerHTML = `<div class="sheet-head"><div><div class="eyebrow">Steg 2 av 2</div><h2>Retter som en sensor …</h2></div><span class="spinner"></span></div><p class="muted small">Dette tar som regel 15–60 sekunder.</p>`;
      try {
        const res = await api("/grade", { body: { taskId: task?.id, delIds, answerText, sketches, question, examSessionId: opts.examSessionId } });
        showResult(s, res, read.cost);
      } catch (e) {
        toast(e.message, true);
        showInterpretation(s, { ...read, transcription: { ...tr, tekst: answerText, skisser: sketches.map((b) => ({ beskrivelse: b })) } }, images);
      }
    });
  }

  function showResult(s, res, readCost) {
    s.el.innerHTML = `
      <div class="sheet-head"><div><div class="eyebrow">Steg 2 av 2 · Retting</div><h2>${esc(task?.tittel || "Din besvarelse")}</h2></div><button class="btn icon ghost" data-close>${I.close}</button></div>
      ${gradeHtml(res.grading, { poeng: res.attempt.poeng, maks: res.attempt.maks })}
      <div class="row between" style="margin-top:24px">
        ${costLine([readCost, res.cost])}
        <div class="row">
          <button class="btn" data-ask>${I.chat} Spør læreren</button>
          <button class="btn" data-keep>Fortsett å skrive</button>
          <button class="btn primary" data-done>Ferdig</button>
        </div>
      </div>`;
    $("[data-done]", s.el).addEventListener("click", async () => { s.close(); await close({ keepDraft: false }); await delDraft(key); opts.onGraded?.(res.attempt); });
    $("[data-keep]", s.el).addEventListener("click", () => s.close());
    $("[data-ask]", s.el).addEventListener("click", async () => {
      s.close(); close();
      sessionStorage.setItem("mt_chat_seed", JSON.stringify({
        context: `Jeg har nettopp fått rettet denne oppgaven:\n${task ? `${task.tittel}\n${task.deler.filter((d) => !delIds?.length || delIds.includes(d.id)).map((d) => `${d.id}) ${d.tekst}`).join("\n")}` : ""}\n\nMitt svar:\n${res.attempt.answerText}\n\nRetting (${res.attempt.poeng}/${res.attempt.maks}): ${res.grading.oppsummering}`,
        message: "Kan du forklare hva jeg gjorde feil, og gi meg et hint til hvordan jeg gjør det riktig?",
      }));
      location.hash = "#/laerer";
    });
  }

  return { close, writer };
}
