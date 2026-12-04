import { PRODUCTS } from "./config.js";

const bp = (p) => Math.round(Number(p) * 100); // centièmes de % (entiers, pas d'erreur flottante)

export function totalBp(products = PRODUCTS) {
  return products.reduce((s, p) => s + Math.max(0, bp(p.probability)), 0);
}
export const isValid = (products = PRODUCTS) => totalBp(products) === 10000;

export const publicProduct = (p) => ({ id: p.id, name: p.name, imageUrl: p.imageUrl });
export const wheelProducts = (products = PRODUCTS) => products.filter((p) => bp(p.probability) > 0);

/** Tirage pondéré. `ticket` ∈ [0, 10000). Un produit à 0 % ne peut jamais sortir. */
export function drawProduct(ticket, products = PRODUCTS) {
  let acc = 0;
  const wheel = wheelProducts(products);
  for (const p of wheel) { acc += bp(p.probability); if (ticket < acc) return p; }
  return wheel[wheel.length - 1];
}
