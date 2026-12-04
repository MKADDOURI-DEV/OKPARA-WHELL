import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { drawProduct, isValid, publicProduct, wheelProducts } from "@/lib/draw";
export const dynamic = "force-dynamic";
const h = { "Cache-Control": "no-store" };
// Le résultat est décidé ici (serveur). Le client n'envoie rien.
export function POST() {
  if (!isValid()) return NextResponse.json({ error: "La roue est momentanément indisponible.", code: "UNAVAILABLE" }, { status: 503, headers: h });
  const prize = drawProduct(crypto.randomInt(0, 10000));
  return NextResponse.json({ product: publicProduct(prize), segments: wheelProducts().map(publicProduct) }, { headers: h });
}
