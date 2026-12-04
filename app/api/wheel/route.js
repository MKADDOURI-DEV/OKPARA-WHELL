import { NextResponse } from "next/server";
import { isValid, publicProduct, wheelProducts } from "@/lib/draw";
export const dynamic = "force-dynamic";
export function GET() {
  if (!isValid()) return NextResponse.json({ state: "UNAVAILABLE", message: "La roue est momentanément indisponible." }, { headers: { "Cache-Control": "no-store" } });
  return NextResponse.json({ state: "READY", segments: wheelProducts().map(publicProduct) }, { headers: { "Cache-Control": "no-store" } });
}
