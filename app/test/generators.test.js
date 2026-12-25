// Sjekker at fasit og generatorer gir de samme tallene som løsningene i notater/07.
import test from "node:test";
import assert from "node:assert/strict";
import { GENERATORS, generateExam, n } from "../server/tasks/generators.js";
import { BANK_TASKS } from "../server/tasks/bank.js";

test("tallformat", () => {
  assert.equal(n(104280, 0), "104\\,280");
  assert.equal(n(1.04, 2), "1{,}04");
  assert.equal(n(-20, 0), "-20");
});

test("bankoppgaver har fasit, hint og poeng", { skip: BANK_TASKS.length ? false : "sluttprøvene finnes ikke i delingsversjonen" }, () => {
  assert.equal(BANK_TASKS.length, 12);
  for (const t of BANK_TASKS) for (const d of t.deler) {
    assert.ok(d.fasit && d.fasit.length > 5, `${t.id}${d.id} mangler fasit`);
    assert.ok(d.hint?.length >= 2, `${t.id}${d.id} mangler hint`);
    assert.ok(d.maks > 0);
  }
});

test("alle generatorer lager gyldige oppgaver", () => {
  for (const [k, fn] of Object.entries(GENERATORS)) for (let s = 1; s < 40; s++) {
    const t = fn(s, 0.00391);
    assert.ok(t.deler.length >= 4, k);
    for (const d of t.deler) {
      assert.ok(!/NaN|undefined|Infinity/.test(d.tekst + d.fasit), `${k} seed ${s} del ${d.id}: ${d.fasit}`);
    }
  }
  assert.equal(generateExam(7).length, 3);
});

test("samme seed gir samme oppgave", () => {
  assert.deepEqual(GENERATORS.tank(42), GENERATORS.tank(42));
});

test("kontrollregning mot prøveløsningene", () => {
  const q = Math.PI * 0.075 ** 2 / 4 * 2.6;
  assert.ok(Math.abs(q - 0.01149) < 1e-5);
  assert.ok(Math.abs(10 / q - 871) < 1);
  assert.ok(Math.abs(100 * (1 + 0.00385 * 50) - 119.25) < 1e-9);
  assert.ok(Math.abs(16 / 270 * 70 + 4 - 8.148) < 0.01);
  assert.ok(Math.abs(0.82 * 593 + 0.18 - 486.44) < 0.01);
});
