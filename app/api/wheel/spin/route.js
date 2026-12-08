import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isValid, pickNext, publicProduct, wheelProducts } from "@/lib/draw";
import { COOKIE, readLast, signLast } from "@/lib/last";
export const dynamic = "force-dynamic";
const h = { "Cache-Control": "no-store" };

// Le résultat est décidé ici (serveur). Le client n'envoie rien ; le cookie est signé, donc non modifiable.
export function POST() {
  if (!isValid()) return NextResponse.json({ error: "La roue est momentanément indisponible.", code: "UNAVAILABLE" }, { status: 503, headers: h });
  const last = readLast(cookies().get(COOKIE)?.value);
  const prize = pickNext(crypto.randomInt(0, 1_000_000_000) / 1_000_000_000, last);
  const res = NextResponse.json({ product: publicProduct(prize), segments: wheelProducts().map(publicProduct) }, { headers: h });
  res.cookies.set(COOKIE, signLast(prize.id), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 12 });
  return res;
}
