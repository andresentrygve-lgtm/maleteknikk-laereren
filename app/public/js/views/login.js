import { api } from "../api.js";
import { toast } from "../util.js";

export default async function login(view) {
  view.innerHTML = `<div style="max-width:380px;margin:12vh auto 0">
    <div class="eyebrow">Måleteknikk-læreren</div><h1 class="title">Logg inn</h1>
    <form class="stack" style="margin-top:20px"><input type="password" placeholder="Passord" autocomplete="current-password" required>
    <button class="btn primary" style="width:100%">Logg inn</button></form></div>`;
  view.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    try { await api("/login", { body: { password: view.querySelector("input").value } }); location.hash = "#/"; location.reload(); }
    catch (er) { toast(er.message, true); }
  });
}
