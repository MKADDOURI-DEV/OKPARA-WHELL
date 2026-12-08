import crypto from "node:crypto";
// Cookie signé (HttpOnly) mémorisant le dernier résultat du visiteur. Définir SPIN_SECRET (Vercel) pour un secret propre.
const secret = () => process.env.SPIN_SECRET || "ok-parapharmacie-roue-secret-par-defaut";
const mac = (id) => crypto.createHmac("sha256", secret()).update(id).digest("base64url").slice(0, 22);
export const COOKIE = "ok_last";
export const signLast = (id) => `${id}.${mac(id)}`;
export function readLast(value) {
  if (!value || typeof value !== "string") return null;
  const i = value.lastIndexOf(".");
  if (i < 1) return null;
  const id = value.slice(0, i), sig = value.slice(i + 1);
  const a = Buffer.from(sig), b = Buffer.from(mac(id));
  return a.length === b.length && crypto.timingSafeEqual(a, b) ? id : null;
}
