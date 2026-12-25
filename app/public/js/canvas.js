// Skrivefelt for penn/finger. Lagrer strekene som vektorer (ikke piksler), så
// angre/gjør om, viskelær, zoom og eksport blir skarpt og raskt.
//
// Inndata (Pointer Events):
//  - pointerType "pen" (Apple Pencil, S Pen): tegner alltid. Når en penn er sett,
//    brukes fingre/håndflate bare til å rulle og zoome (håndflatevern).
//  - "touch" uten penn (f.eks. iPad 5 med kapasitiv penn/finger): én finger tegner,
//    to fingre ruller/zoomer. Kommer finger nr. 2 rett etter at en strek startet,
//    slettes streken (det var trolig håndflaten). Svært store berøringer ignoreres.
//    Kort trykk med to fingre = angre.
//  - mus: venstre knapp tegner, hjul ruller, Ctrl + hjul zoomer.

export const PAGE_W = 1240;   // A4 ved 150 dpi
export const PAGE_H = 1754;
const GAP = 40;
const INK = { "#f2f3f5": "#111111", "#3d9bff": "#1d4ed8", "#ff9f43": "#c2410c", "#34d399": "#047857" };

export class Writer {
  constructor(stage, opts = {}) {
    this.stage = stage;
    this.opts = opts;
    this.pages = opts.pages?.length ? opts.pages : [{ strokes: [] }];
    this.undoStack = [];
    this.redoStack = [];
    this.tool = "pen";
    this.color = "#f2f3f5";
    this.width = 3;
    this.penSeen = localStorage.getItem("mt_penSeen") === "1";
    this.inputMode = localStorage.getItem("mt_inputMode") || "auto"; // auto | pen | finger
    this.view = { s: 1, x: 0, y: 0 };
    this.pointers = new Map();
    this.cur = null;
    this.gesture = null;

    this.base = document.createElement("canvas");
    this.live = document.createElement("canvas");
    stage.append(this.base, this.live);
    this.bctx = this.base.getContext("2d");
    this.lctx = this.live.getContext("2d");

    this._bind();
    this.resize();
    this.fitWidth();
    this._ro = new ResizeObserver(() => { this.resize(); this.render(); });
    this._ro.observe(stage);
  }

  destroy() {
    this._ro.disconnect();
    window.removeEventListener("keydown", this._onKey);
  }

  // ---------- størrelser og visning ----------
  resize() {
    const r = this.stage.getBoundingClientRect();
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
    // Begrens pikselantallet (eldre iPader har lite minne til canvas)
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const c of [this.base, this.live]) {
      c.width = Math.round(this.w * this.dpr); c.height = Math.round(this.h * this.dpr);
      c.style.width = this.w + "px"; c.style.height = this.h + "px";
    }
  }
  fitWidth() {
    const s = Math.min(2, (this.w - 24) / PAGE_W);
    this.view = { s, x: (this.w - PAGE_W * s) / 2, y: 12 - this.currentPage() * (PAGE_H + GAP) * s };
    this._clampView();
    this.render();
  }
  zoomBy(f, cx = this.w / 2, cy = this.h / 2) {
    const s = Math.max(0.2, Math.min(4, this.view.s * f));
    const k = s / this.view.s;
    this.view.x = cx - (cx - this.view.x) * k;
    this.view.y = cy - (cy - this.view.y) * k;
    this.view.s = s;
    this._clampView();
    this.render();
  }
  _clampView() {
    const v = this.view;
    const totalH = (this.pages.length * (PAGE_H + GAP) - GAP) * v.s;
    const pw = PAGE_W * v.s;
    v.x = pw < this.w ? Math.min(Math.max(v.x, 0), this.w - pw) : Math.min(40, Math.max(v.x, this.w - pw - 40));
    v.y = Math.min(80, Math.max(v.y, this.h - totalH - 80));
  }
  toPage(clientX, clientY) {
    const r = this.stage.getBoundingClientRect();
    return [(clientX - r.left - this.view.x) / this.view.s, (clientY - r.top - this.view.y) / this.view.s];
  }
  pageOf(y) { return Math.max(0, Math.min(this.pages.length - 1, Math.floor(y / (PAGE_H + GAP)))); }
  currentPage() {
    const midY = (this.h / 2 - this.view.y) / this.view.s;
    return this.pageOf(midY);
  }

  // ---------- tegning ----------
  render() {
    const c = this.bctx, v = this.view, d = this.dpr;
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    c.setTransform(d * v.s, 0, 0, d * v.s, d * v.x, d * v.y);
    const top = -v.y / v.s, bottom = (this.h - v.y) / v.s;
    this.pages.forEach((p, i) => {
      const oy = i * (PAGE_H + GAP);
      if (oy > bottom || oy + PAGE_H < top) return;
      c.fillStyle = "#0d0f12";
      c.fillRect(0, oy, PAGE_W, PAGE_H);
      // rutenett
      c.strokeStyle = "rgba(255,255,255,0.05)";
      c.lineWidth = 1 / v.s;
      c.beginPath();
      for (let gx = 40; gx < PAGE_W; gx += 40) { c.moveTo(gx, oy); c.lineTo(gx, oy + PAGE_H); }
      for (let gy = 40; gy < PAGE_H; gy += 40) { c.moveTo(0, oy + gy); c.lineTo(PAGE_W, oy + gy); }
      c.stroke();
      c.strokeStyle = "rgba(255,255,255,0.12)";
      c.strokeRect(0, oy, PAGE_W, PAGE_H);
      c.save();
      c.translate(0, oy);
      for (const st of p.strokes) drawStroke(c, st);
      c.restore();
    });
    this._clearLive();
    this.opts.onView?.(this.currentPage(), this.pages.length);
  }
  _clearLive() {
    const c = this.lctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, this.live.width, this.live.height);
  }
  _drawLive() {
    // Tegn bare den pågående streken på det øvre laget
    const c = this.lctx, v = this.view, d = this.dpr;
    this._clearLive();
    if (!this.cur) return;
    c.setTransform(d * v.s, 0, 0, d * v.s, d * v.x, d * v.y + d * v.s * this.cur.page * (PAGE_H + GAP));
    if (this.cur.tool === "eraser") {
      const p = this.cur.pts.at(-1);
      if (!p) return;
      c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 1.5 / v.s;
      c.beginPath(); c.arc(p[0], p[1], this.eraserR(), 0, Math.PI * 2); c.stroke();
    } else drawStroke(c, this.cur);
  }
  eraserR() { return 14 / Math.max(0.5, this.view.s); }

  // ---------- inndata ----------
  _bind() {
    const el = this.live;
    el.addEventListener("pointerdown", (e) => this._down(e));
    el.addEventListener("pointermove", (e) => this._move(e));
    el.addEventListener("pointerup", (e) => this._up(e));
    el.addEventListener("pointercancel", (e) => this._up(e, true));
    el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") this._up(e); });
    el.addEventListener("contextmenu", (e) => e.preventDefault());
    // iOS: hindre at nettleseren ruller/zoomer siden
    for (const t of ["touchstart", "touchmove", "gesturestart", "gesturechange"]) el.addEventListener(t, (e) => e.preventDefault(), { passive: false });
    el.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const r = this.stage.getBoundingClientRect();
        this.zoomBy(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
      } else { this.view.x -= e.deltaX; this.view.y -= e.deltaY; this._clampView(); this.render(); }
    }, { passive: false });
    this._onKey = (e) => {
      if (e.target.closest?.("input, textarea")) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? this.redo() : this.undo(); }
    };
    window.addEventListener("keydown", this._onKey);
  }

  _drawsWith(e) {
    if (e.pointerType === "pen") return true;
    if (e.pointerType === "mouse") return e.button === 0;
    // touch
    if (this.inputMode === "pen") return false;
    if (this.inputMode === "finger") return true;
    return !this.penSeen;
  }

  _down(e) {
    e.preventDefault();
    if (e.pointerType === "pen" && !this.penSeen) {
      this.penSeen = true; localStorage.setItem("mt_penSeen", "1");
      this.opts.onMode?.();
    }
    // Svært store berøringer = håndflate
    if (e.pointerType === "touch" && e.width > 45 && e.height > 45) return;
    try { this.live.setPointerCapture(e.pointerId); } catch {}
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType, t: performance.now() });

    const touches = [...this.pointers.values()].filter((p) => p.type === "touch");
    if (e.pointerType === "touch" && touches.length >= 2) {
      // To fingre: avbryt eventuell strek som nettopp startet (trolig håndflate) og start gest
      if (this.cur && this.cur.pointerType === "touch") {
        const young = performance.now() - this.cur.t0 < 350 || this.cur.pts.length < 12;
        if (young) this.cur = null; else this._commit();
        this._clearLive();
      }
      this._startGesture();
      return;
    }
    if (this.gesture) return;
    if (!this._drawsWith(e)) { if (e.pointerType === "touch") this._startGesture(); return; }
    if (this.cur) return; // allerede en strek i gang
    const [x, y] = this.toPage(e.clientX, e.clientY);
    const page = this.pageOf(y);
    const ly = y - page * (PAGE_H + GAP);
    if (ly < 0 || ly > PAGE_H) return;
    this.cur = {
      tool: this.tool, color: this.color, w: this.width, page, pointerId: e.pointerId, pointerType: e.pointerType, t0: performance.now(),
      pressure: e.pointerType === "pen", pts: [[x, ly, e.pressure || 0.5]],
    };
    if (this.tool === "eraser") this._eraseAt(this.cur.page, x, ly);
    this._drawLive();
  }

  _move(e) {
    const p = this.pointers.get(e.pointerId);
    if (!p) return;
    if (this.gesture && p.type === "touch") {
      p.x = e.clientX; p.y = e.clientY;
      this._updateGesture();
      return;
    }
    if (!this.cur || this.cur.pointerId !== e.pointerId) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of evs.length ? evs : [e]) {
      const [x, y] = this.toPage(ev.clientX, ev.clientY);
      const ly = y - this.cur.page * (PAGE_H + GAP);
      const last = this.cur.pts.at(-1);
      if (Math.hypot(x - last[0], ly - last[1]) < 0.8 / this.view.s) continue;
      this.cur.pts.push([x, Math.max(0, Math.min(PAGE_H, ly)), ev.pressure || 0.5]);
      if (this.cur.tool === "eraser") this._eraseAt(this.cur.page, x, ly);
    }
    this._drawLive();
  }

  _up(e, cancelled = false) {
    const p = this.pointers.get(e.pointerId);
    this.pointers.delete(e.pointerId);
    if (this.gesture && p?.type === "touch") {
      const remaining = [...this.pointers.values()].filter((q) => q.type === "touch").length;
      if (remaining === 0) this._endGesture();
      else this._startGesture();
      return;
    }
    if (this.cur && this.cur.pointerId === e.pointerId) {
      if (cancelled && this.cur.pointerType === "touch") { this.cur = null; this._clearLive(); return; }
      this._commit();
    }
  }

  _commit() {
    const st = this.cur;
    this.cur = null;
    if (!st) return;
    if (st.tool === "eraser") {
      if (st.erased?.length) this._push({ type: "erase", page: st.page, items: st.erased });
      this.render();
      return;
    }
    if (st.pts.length === 1) st.pts.push([st.pts[0][0] + 0.5, st.pts[0][1] + 0.5, st.pts[0][2]]); // prikk
    const stroke = { color: st.color, w: st.w, pressure: st.pressure, pts: st.pts.map(([x, y, pr]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10, Math.round(pr * 100) / 100]) };
    this.pages[st.page].strokes.push(stroke);
    this._push({ type: "add", page: st.page, stroke });
    // Tegn den nye streken rett på grunnlaget (raskere enn full render)
    const c = this.bctx, v = this.view, d = this.dpr;
    c.setTransform(d * v.s, 0, 0, d * v.s, d * v.x, d * v.y + d * v.s * st.page * (PAGE_H + GAP));
    drawStroke(c, stroke);
    this._clearLive();
  }

  _eraseAt(page, x, y) {
    const r = this.eraserR();
    const strokes = this.pages[page].strokes;
    for (let i = strokes.length - 1; i >= 0; i--) {
      if (hitStroke(strokes[i], x, y, r)) {
        const [s] = strokes.splice(i, 1);
        (this.cur.erased ||= []).push({ index: i, stroke: s });
        this.render();
      }
    }
  }

  // ---------- to-finger-gest: rulle, zoome, angre ----------
  _startGesture() {
    const pts = [...this.pointers.values()].filter((p) => p.type === "touch");
    if (!pts.length) return;
    const c = centroid(pts);
    this.gesture = { start: { ...this.view }, c0: c, d0: pts.length > 1 ? dist(pts[0], pts[1]) : 0, n: pts.length, maxN: Math.max(this.gesture?.maxN || 0, pts.length), t0: this.gesture?.t0 || performance.now(), moved: this.gesture?.moved || 0 };
  }
  _updateGesture() {
    const g = this.gesture;
    const pts = [...this.pointers.values()].filter((p) => p.type === "touch");
    if (!g || !pts.length) return;
    const c = centroid(pts);
    let s = g.start.s;
    if (pts.length > 1 && g.d0 > 20) s = Math.max(0.2, Math.min(4, g.start.s * (dist(pts[0], pts[1]) / g.d0)));
    const r = this.stage.getBoundingClientRect();
    const cx0 = g.c0.x - r.left, cy0 = g.c0.y - r.top;
    const k = s / g.start.s;
    this.view.s = s;
    this.view.x = c.x - r.left - (cx0 - g.start.x) * k;
    this.view.y = c.y - r.top - (cy0 - g.start.y) * k;
    g.moved = Math.max(g.moved, Math.hypot(c.x - g.c0.x, c.y - g.c0.y), Math.abs(k - 1) * 200);
    this._clampView();
    if (!this._raf) this._raf = requestAnimationFrame(() => { this._raf = null; this.render(); });
  }
  _endGesture() {
    const g = this.gesture;
    this.gesture = null;
    if (g && g.maxN === 2 && g.moved < 12 && performance.now() - g.t0 < 300) { this.undo(); this.opts.onToast?.("Angret"); }
    this.render();
  }

  // ---------- angre / gjør om ----------
  _push(action) {
    this.undoStack.push(action);
    if (this.undoStack.length > 300) this.undoStack.shift();
    this.redoStack = [];
    this._changed();
  }
  undo() {
    const a = this.undoStack.pop();
    if (!a) return;
    const strokes = this.pages[a.page]?.strokes;
    if (a.type === "add") { const i = strokes.lastIndexOf(a.stroke); if (i >= 0) strokes.splice(i, 1); }
    else if (a.type === "erase") [...a.items].reverse().forEach((it) => strokes.splice(it.index, 0, it.stroke));
    else if (a.type === "clear") this.pages[a.page].strokes = a.strokes;
    else if (a.type === "addPage") this.pages.splice(a.page, 1);
    this.redoStack.push(a);
    this._changed(); this.render();
  }
  redo() {
    const a = this.redoStack.pop();
    if (!a) return;
    const strokes = this.pages[a.page]?.strokes;
    if (a.type === "add") strokes.push(a.stroke);
    else if (a.type === "erase") a.items.forEach((it) => { const i = strokes.indexOf(it.stroke); if (i >= 0) strokes.splice(i, 1); });
    else if (a.type === "clear") this.pages[a.page].strokes = [];
    else if (a.type === "addPage") this.pages.splice(a.page, 0, { strokes: [] });
    this.undoStack.push(a);
    this._changed(); this.render();
  }
  clearPage() {
    const page = this.currentPage();
    const old = this.pages[page].strokes;
    if (!old.length) return;
    this.pages[page].strokes = [];
    this._push({ type: "clear", page, strokes: old });
    this.render();
  }
  addPage() {
    this.pages.push({ strokes: [] });
    this._push({ type: "addPage", page: this.pages.length - 1 });
    this.goToPage(this.pages.length - 1);
  }
  goToPage(i) {
    this.view.y = 12 - i * (PAGE_H + GAP) * this.view.s;
    this._clampView();
    this.render();
  }
  _changed() { this.opts.onChange?.(this.pages, this.undoStack.length, this.redoStack.length); }
  isEmpty() { return this.pages.every((p) => !p.strokes.length); }

  exportPages(o) { return exportPages(this.pages, o); }
}

// Eksport til bilde (svart blekk på hvitt, beskåret). Virker også uten åpent skrivefelt.
export async function exportPages(pages, { maxSide = 1568, quality = 0.82 } = {}) {
  const out = [];
  for (const p of pages) {
    if (!p.strokes.length) continue;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const s of p.strokes) for (const [x, y] of s.pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const m = 40;
    x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(PAGE_W, x1 + m); y1 = Math.min(PAGE_H, y1 + m);
    // Minst en viss størrelse, så små svar ikke blir forstørret uskarpt
    const bw = Math.max(x1 - x0, 400), bh = Math.max(y1 - y0, 200);
    const scale = Math.min(1.25, maxSide / Math.max(bw, bh));
    const cv = document.createElement("canvas");
    cv.width = Math.round(bw * scale); cv.height = Math.round(bh * scale);
    const c = cv.getContext("2d");
    c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height);
    c.setTransform(scale, 0, 0, scale, -x0 * scale, -y0 * scale);
    for (const s of p.strokes) drawStroke(c, { ...s, color: INK[s.color] || "#111", w: Math.max(s.w, 2.4) });
    const dataUrl = cv.toDataURL("image/jpeg", quality);
    out.push({ dataUrl, data: dataUrl.split(",")[1], mediaType: "image/jpeg", w: cv.width, h: cv.height });
  }
  return out;
}

// ---------- hjelpefunksjoner ----------
function drawStroke(c, s) {
  const pts = s.pts;
  if (!pts.length) return;
  c.strokeStyle = s.color; c.fillStyle = s.color;
  c.lineCap = "round"; c.lineJoin = "round";
  if (!s.pressure) {
    c.lineWidth = s.w;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    if (pts.length < 3) { for (const p of pts) c.lineTo(p[0], p[1]); }
    else {
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
        c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
      }
      const l = pts.at(-1); c.lineTo(l[0], l[1]);
    }
    c.stroke();
    return;
  }
  // Trykkfølsom: segment for segment med varierende bredde
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    c.lineWidth = s.w * (0.35 + 1.3 * ((a[2] + b[2]) / 2));
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
  }
}

function hitStroke(s, x, y, r) {
  const rr = r + s.w / 2;
  for (let i = 0; i < s.pts.length; i++) {
    const a = s.pts[i];
    if (Math.abs(a[0] - x) > rr + 60 || Math.abs(a[1] - y) > rr + 60) continue;
    const b = s.pts[i + 1] || a;
    if (segDist(x, y, a[0], a[1], b[0], b[1]) <= rr) return true;
  }
  return false;
}
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  let t = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
const centroid = (pts) => ({ x: pts.reduce((s, p) => s + p.x, 0) / pts.length, y: pts.reduce((s, p) => s + p.y, 0) / pts.length });
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
