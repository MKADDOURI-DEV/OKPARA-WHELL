import test from "node:test";
import assert from "node:assert/strict";
import { randomInt } from "node:crypto";
import { PRODUCTS } from "../lib/config.js";
import { drawProduct, drawable, isValid, totalBp, wheelProducts } from "../lib/draw.js";

test("pourcentages exacts et total = 100 %", () => {
  const by = Object.fromEntries(PRODUCTS.map((p) => [p.id, p.probability]));
  assert.deepEqual([by["cire-aisselles"], by["cire-duvet"], by.manucure, by.modelage], [32, 32, 32, 4]);
  assert.equal(PRODUCTS.length, 10); assert.equal(wheelProducts().length, 10); assert.equal(drawable().length, 4);
  assert.equal(totalBp(), 10000); assert.ok(isValid());
});
test("frontières exactes du tirage", () => {
  const id = (t) => drawProduct(t).id;
  assert.equal(id(0), "cire-aisselles"); assert.equal(id(3199), "cire-aisselles");
  assert.equal(id(3200), "cire-duvet"); assert.equal(id(6399), "cire-duvet");
  assert.equal(id(6400), "manucure"); assert.equal(id(9599), "manucure");
  assert.equal(id(9600), "modelage"); assert.equal(id(9999), "modelage");
});
test("produit à 0 % ne sort jamais, total ≠ 100 détecté", () => {
  const ps = [...PRODUCTS.slice(0, 3).map((p) => ({ ...p, probability: 50 / 1.5 })), { id: "zero", name: "Zero", probability: 0 }];
  assert.equal(isValid([{ id: "a", probability: 99 }]), false);
  const two = [{ id: "a", name: "A", probability: 60 }, { id: "z", name: "Z", probability: 0 }, { id: "b", name: "B", probability: 40 }];
  assert.ok(isValid(two)); assert.equal(wheelProducts(two).length, 3); assert.equal(drawable(two).length, 2);
  for (let t = 0; t < 10000; t++) assert.notEqual(drawProduct(t, two).id, "z");
  const zeros = new Set(PRODUCTS.filter((p) => p.probability === 0).map((p) => p.id));
  for (let t = 0; t < 10000; t++) assert.ok(!zeros.has(drawProduct(t).id));
  assert.ok(ps.length);
});
test("distribution statistique (20 000 tirages)", () => {
  const c = {}; const N = 20000;
  for (let i = 0; i < N; i++) { const p = drawProduct(randomInt(0, 10000)); c[p.id] = (c[p.id] || 0) + 1; }
  for (const k of ["cire-aisselles", "cire-duvet", "manucure"]) assert.ok(Math.abs((c[k] / N) * 100 - 32) < 1.5, k);
  assert.ok(Math.abs((c.modelage / N) * 100 - 4) < 0.8);
});
