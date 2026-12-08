import test from "node:test";
import assert from "node:assert/strict";
import { randomInt } from "node:crypto";
import { PRODUCTS } from "../lib/config.js";
import { drawable, isValid, percentOf, pickNext, totalWeight, wheelProducts } from "../lib/draw.js";
import { readLast, signLast } from "../lib/last.js";

const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${a} ≠ ${b}`);

test("pourcentages demandés : Merci 20, Try again 20, 3 services 55 (18,33 chacun), Modelage 5", () => {
  assert.equal(totalWeight(), 300);
  close(percentOf(byId.merci), 20); close(percentOf(byId["try-again"]), 20);
  for (const id of ["cire-duvet", "cire-aisselles", "manucure"]) close(percentOf(byId[id]), 55 / 3);
  close(percentOf(byId["cire-duvet"]) + percentOf(byId["cire-aisselles"]) + percentOf(byId.manucure), 55);
  close(percentOf(byId.modelage), 5);
  assert.equal(PRODUCTS.length, 10); assert.equal(wheelProducts().length, 10); assert.equal(drawable().length, 6);
  assert.ok(isValid());
});

test("mise en page : cadeaux gagnants espacés, Merci et Try again non adjacents", () => {
  const n = PRODUCTS.length; const pos = (id) => PRODUCTS.findIndex((p) => p.id === id);
  const adjacent = (a, b) => { const d = Math.abs(pos(a) - pos(b)); return d === 1 || d === n - 1; };
  const prizes = ["cire-aisselles", "cire-duvet", "manucure", "modelage"];
  for (const a of prizes) for (const b of prizes) if (a !== b) assert.ok(!adjacent(a, b), `${a}/${b}`);
  assert.ok(!adjacent("merci", "try-again"));
});

test("premier tour : bornes exactes (poids / total)", () => {
  const id = (u) => pickNext(u, null).id;
  assert.equal(id(0), "cire-aisselles"); assert.equal(id(54 / 300), "cire-aisselles");
  assert.equal(id(55 / 300 + 1e-9), "cire-duvet");
  assert.equal(id(0.9999999), "try-again");
});

test("jamais le même résultat deux fois de suite + pourcentages à long terme exacts (400 000 tours)", () => {
  let last = null; const N = 400000; const c = {};
  for (let i = 0; i < N; i++) {
    const p = pickNext(randomInt(0, 1_000_000_000) / 1_000_000_000, last);
    assert.notEqual(p.id, last, "répétition");
    c[p.id] = (c[p.id] || 0) + 1; last = p.id;
  }
  for (const p of drawable()) assert.ok(Math.abs((c[p.id] / N) * 100 - percentOf(p)) < 0.35, `${p.id}: ${(c[p.id] / N) * 100}`);
  assert.deepEqual(Object.keys(c).sort(), drawable().map((p) => p.id).sort());
});

test("un produit à poids 0 ne sort jamais, quel que soit le dernier résultat", () => {
  const zeros = new Set(PRODUCTS.filter((p) => p.weight === 0).map((p) => p.id));
  assert.equal(zeros.size, 4);
  for (const last of [null, ...PRODUCTS.map((p) => p.id)]) for (let i = 0; i <= 2000; i++) assert.ok(!zeros.has(pickNext(i / 2001, last).id));
});

test("cookie signé : valeur falsifiée refusée", () => {
  const v = signLast("merci");
  assert.equal(readLast(v), "merci");
  assert.equal(readLast("modelage." + v.split(".")[1]), null);
  assert.equal(readLast("merci.AAAA"), null); assert.equal(readLast(""), null); assert.equal(readLast(undefined), null);
});

test("configuration invalide détectée", () => {
  assert.equal(isValid(PRODUCTS.map((p) => ({ ...p, weight: 0 }))), false);
  assert.equal(isValid(PRODUCTS.map((p) => ({ ...p, weight: 1.5 }))), false);
});
