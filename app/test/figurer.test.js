import { test } from "node:test";
import assert from "node:assert/strict";
import { loadFigures, figureCatalog } from "../server/figurer.js";

test("skissene hentes fra kilde-html og er trygge å vise", () => {
  const f = loadFigures();
  assert.ok(f.length >= 40, `fant bare ${f.length} skisser`);
  const ids = new Set();
  for (const x of f) {
    assert.ok(!ids.has(x.id), `dobbel id ${x.id}`); ids.add(x.id);
    assert.ok(x.tittel && x.tema, x.id);
    assert.match(x.svg, /^<svg[^>]*xmlns=/, x.id);
    assert.ok(!/<script|\son\w+=|var\(--/i.test(x.svg), `${x.id} har script, hendelser eller ulest CSS-variabel`);
  }
  for (const id of ["niva-1", "temp-3", "flow-1", "beg-1", "sig-1", "sig-2", "sig-9"]) assert.ok(ids.has(id), id);
  assert.ok(figureCatalog().includes("niva-1: Hydrostatisk"));
});
