import { PRODUCTS } from "./config.js";

const w = (p) => Math.max(0, Number(p.weight) || 0);

export const totalWeight = (products = PRODUCTS) => products.reduce((s, p) => s + w(p), 0);
/** Produits qui peuvent sortir (poids > 0). */
export const drawable = (products = PRODUCTS) => products.filter((p) => w(p) > 0);
/** Tous les produits sont affichés sur la roue. */
export const wheelProducts = (products = PRODUCTS) => products;
export const percentOf = (p, products = PRODUCTS) => (totalWeight(products) ? (w(p) / totalWeight(products)) * 100 : 0);

export const isValid = (products = PRODUCTS) =>
  products.every((p) => Number.isInteger(p.weight) && p.weight >= 0) && drawable(products).length >= 3;

export const publicProduct = (p) => ({ id: p.id, name: p.name, imageUrl: p.imageUrl, description: p.description || "", card: Boolean(p.card), kind: p.kind || "prize" });

/**
 * Coefficients k tels que la chaîne « jamais deux fois de suite le même résultat » avec
 * P(i→j) ∝ π_j·k_j (j ≠ i) ait EXACTEMENT π comme distribution à long terme (chaîne réversible).
 * Retourne null si impossible (un résultat > 50 %) : on se rabat alors sur une exclusion simple.
 */
export function solveK(pis) {
  const f = (S) => pis.reduce((s, p) => s + (S - Math.sqrt(Math.max(0, S * S - 4 * p))) / 2, 0) - S;
  let lo = 2 * Math.sqrt(Math.max(...pis));
  let hi = lo * 50;
  if (!(f(lo) > 0 && f(hi) < 0)) return null;
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
  const S = (lo + hi) / 2;
  return pis.map((p) => (S - Math.sqrt(S * S - 4 * p)) / (2 * p));
}

/**
 * Tire le prochain résultat. u ∈ [0,1). lastId = dernier résultat de ce visiteur (ou null).
 * - Premier tour : probabilités exactes (poids / total).
 * - Ensuite : jamais le même résultat deux fois de suite, tout en gardant les mêmes pourcentages à long terme.
 * Un produit à poids 0 ne sort jamais.
 */
export function pickNext(u, lastId = null, products = PRODUCTS) {
  const pool = drawable(products);
  const T = totalWeight(products);
  const pis = pool.map((p) => w(p) / T);
  let weights = pis;
  if (lastId && pool.some((p) => p.id === lastId)) {
    const k = solveK(pis) || pis.map(() => 1);
    weights = pool.map((p, i) => (p.id === lastId ? 0 : pis[i] * k[i]));
  }
  const sum = weights.reduce((a, b) => a + b, 0);
  const x = u * sum;
  let acc = 0;
  for (let i = 0; i < pool.length; i++) { acc += weights[i]; if (x < acc && weights[i] > 0) return pool[i]; }
  return pool.filter((_, i) => weights[i] > 0).pop();
}
