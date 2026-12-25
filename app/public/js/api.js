// Små hjelpere for å snakke med serveren.
export async function api(path, opts = {}) {
  const res = await fetch("/api" + path, {
    method: opts.method || (opts.body ? "POST" : "GET"),
    headers: opts.body ? { "Content-Type": "application/json" } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: "same-origin",
  });
  if (res.status === 401) {
    const j = await res.json().catch(() => ({}));
    if (j.error === "login") { location.hash = "#/login"; throw new Error("Logg inn først"); }
  }
  const data = await res.json().catch(() => ({ error: "Ugyldig svar fra serveren" }));
  if (!res.ok) throw new Error(data.error || `Feil ${res.status}`);
  return data;
}

// Strømmer lærer-chatten (Server-Sent Events over fetch).
export async function streamChat(body, { onStart, onText, onThinking, onDone, onError }) {
  const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok || !res.body) { onError?.((await res.json().catch(() => ({}))).error || "Feil"); return; }
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf("\n\n")) >= 0) {
      const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
      const ev = /^event: (.*)$/m.exec(chunk)?.[1];
      const data = JSON.parse(/^data: (.*)$/m.exec(chunk)?.[1] || "{}");
      if (ev === "start") onStart?.(data);
      else if (ev === "text") onText?.(data.d);
      else if (ev === "thinking") onThinking?.();
      else if (ev === "done") onDone?.(data);
      else if (ev === "error") onError?.(data.error);
    }
  }
}

let status = null;
export async function getStatus(force = false) {
  if (!status || force) status = await api("/status");
  return status;
}
