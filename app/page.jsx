"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Wheel, { targetRotation } from "@/components/Wheel";

const CONF = ["#C9A24B", "#1F4D3E", "#E4CB9A", "#2F6B54", "#FAF7F1"];

export default function Home() {
  const [info, setInfo] = useState(null);
  const [segments, setSegments] = useState([]);
  const [rotation, setRotation] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle | requesting | animating | done
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);
  const rotRef = useRef(0);
  const lock = useRef(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/wheel", { cache: "no-store" }).then((r) => r.json())
      .then((d) => { if (alive) { setInfo(d); if (d.segments) setSegments(d.segments); } })
      .catch(() => alive && setInfo({ state: "ERROR", message: "Connexion impossible. Vérifiez votre réseau puis rechargez la page." }));
    return () => { alive = false; };
  }, []);

  const confetti = useCallback(async () => {
    const fire = (await import("canvas-confetti")).default;
    fire({ particleCount: 110, spread: 80, startVelocity: 45, origin: { x: 0.5, y: 0.45 }, colors: CONF, disableForReducedMotion: true });
    setTimeout(() => fire({ particleCount: 70, spread: 120, startVelocity: 32, origin: { x: 0.5, y: 0.4 }, colors: CONF, disableForReducedMotion: true }), 280);
  }, []);

  const spin = async () => {
    if (lock.current) return; // anti double-clic
    lock.current = true; setError(""); setPhase("requesting");
    try {
      const res = await fetch("/api/wheel/spin", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setPhase("idle"); lock.current = false;
        if (data.code === "UNAVAILABLE") setInfo({ state: "UNAVAILABLE", message: data.error }); else setError(data.error || "Une erreur est survenue. Réessayez.");
        return;
      }
      // Résultat décidé par le serveur ; l'animation ne fait que l'afficher.
      const index = data.segments.findIndex((s) => s.id === data.product.id);
      setSegments(data.segments); setResult(data);
      const next = targetRotation(rotRef.current, index, data.segments.length);
      rotRef.current = next; setRotation(next); setPhase("animating");
    } catch {
      setPhase("idle"); lock.current = false; setError("Connexion impossible. Réessayez.");
    }
  };
  const onSpinEnd = () => { setPhase("done"); setShowResult(true); if ((result?.product?.kind || "prize") === "prize") confetti(); };
  const again = () => { setShowResult(false); setResult(null); setPhase("idle"); lock.current = false; };

  if (!info) return <main className="flex min-h-screen items-center justify-center"><div className="h-9 w-9 animate-spin rounded-full border-2 border-[#C9A24B] border-t-transparent" aria-label="Chargement" /></main>;
  if (info.state !== "READY")
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-center">
        <div className="max-w-sm rounded-[28px] border border-[#E4CB9A]/70 bg-[#FAF7F1] p-8">
          <h1 className="font-heading text-2xl text-[#122A22]">Roue indisponible</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-[#54665E]">{info.message}</p>
        </div>
      </main>
    );

  const busy = phase === "requesting" || phase === "animating";
  const kind = result?.product?.kind || "prize";
  const T = {
    prize: { eyebrow: "Votre cadeau", title: "Félicitations !", body: "Présentez cet écran en caisse pour profiter de votre cadeau." },
    retry: { eyebrow: "Encore une chance", title: "Try again !", body: "Pas de cadeau cette fois, mais vous pouvez retenter votre chance tout de suite." },
    thanks: { eyebrow: "Participation", title: "Merci !", body: "Pas de cadeau cette fois. Merci d'avoir participé, à bientôt chez OK Parapharmacie." },
  }[kind];
  return (
    <main className="min-h-screen px-5 pb-16 pt-8 text-center">
      <div className="mx-auto flex max-w-[560px] flex-col items-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/40 bg-white/60 px-4 py-1.5 text-[9px] font-medium uppercase tracking-[0.32em] text-[#8A6B2B]">OK Parapharmacie</span>
      <h1 className="mt-5 font-heading text-[30px] leading-[1.08] tracking-tight text-[#122A22]">Tournez la roue, repartez avec votre cadeau</h1>
      <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-[#54665E]">Appuyez sur le bouton pour tenter votre chance.</p>

      <div className="relative mt-8 w-full max-w-[420px]">
        <div aria-hidden className="absolute left-1/2 top-[-8px] z-20 -translate-x-1/2"><div className="h-0 w-0 border-x-[12px] border-t-[26px] border-x-transparent border-t-[#B08A3E] drop-shadow-[0_6px_10px_rgba(18,42,34,0.35)]" /></div>
        <div className="rounded-full bg-gradient-to-br from-[#EBD7AC] via-[#C9A24B] to-[#8A6B2B] p-[7px] shadow-[0_38px_80px_-36px_rgba(18,42,34,0.6)]">
          <div className="rounded-full bg-[#FAF7F1] p-[6px]"><div className="overflow-hidden rounded-full bg-white"><Wheel segments={segments} rotation={rotation} animating={phase === "animating"} onSpinEnd={onSpinEnd} /></div></div>
        </div>
      </div>

      <button type="button" onClick={phase === "done" ? again : spin} disabled={busy}
        className="mt-9 flex w-full max-w-[330px] items-center justify-center gap-3 rounded-full bg-[#122A22] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#FAF7F1] shadow-[0_20px_45px_-22px_rgba(18,42,34,0.85)] transition hover:bg-[#1F4D3E] disabled:cursor-not-allowed disabled:opacity-60">
        {phase === "requesting" && <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#FAF7F1] border-t-transparent" />}
        {phase === "requesting" ? "Un instant…" : phase === "animating" ? "La roue tourne…" : phase === "done" ? "Rejouer" : "Tourner la roue"}
      </button>
      {error ? <p role="alert" className="mt-4 max-w-xs text-[13px] text-[#B3261E]">{error}</p> : null}
      </div>

      <section aria-labelledby="cadeaux" className="mx-auto mt-16 max-w-5xl">
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#8A6B2B]">À découvrir</p>
        <h2 id="cadeaux" className="mt-3 font-heading text-[26px] leading-tight tracking-tight text-[#122A22] sm:text-3xl">Les cadeaux de la roue</h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {segments.filter((s) => s.card).map((p) => (
            <li key={p.id} className="overflow-hidden rounded-[22px] border border-[#E4CB9A]/70 bg-white/80 shadow-[0_24px_50px_-34px_rgba(18,42,34,0.45)]">
              <div className="aspect-[4/3] w-full bg-[#EFE9DC]">
                {p.imageUrl ? <img src={p.imageUrl} alt={p.name} loading="lazy" className="h-full w-full object-cover" /> : null}
              </div>
              <div className="p-5">
                <h3 className="font-heading text-xl text-[#122A22]">{p.name}</h3>
                {p.description ? <p className="mt-2 text-[13.5px] leading-relaxed text-[#54665E]">{p.description}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {showResult && result ? (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-[#122A22]/55 px-5 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-[28px] border border-[#E4CB9A]/70 bg-[#FAF7F1] px-7 pb-8 pt-9 text-center shadow-[0_40px_90px_-40px_rgba(18,42,34,0.6)]">
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#8A6B2B]">{T.eyebrow}</p>
            <div className="mx-auto mt-5 flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border border-[#C9A24B]/50 bg-white">
              {result.product.imageUrl ? <img src={result.product.imageUrl} alt={result.product.name} className="h-full w-full object-cover" /> : <span className="font-heading text-3xl text-[#1F4D3E]">{result.product.name.slice(0, 2).toUpperCase()}</span>}
            </div>
            <h2 className="mt-6 font-heading text-[26px] leading-tight text-[#122A22]">{T.title}</h2>
            {kind === "prize" ? <p className="mt-1.5 font-heading text-xl text-[#1F4D3E]">{result.product.name}</p> : null}
            <p className="mx-auto mt-3 max-w-[19rem] text-[13px] leading-relaxed text-[#54665E]">{T.body}</p>
            <button onClick={() => setShowResult(false)} className="mt-5 text-[11px] uppercase tracking-[0.2em] text-[#5C6F66] underline">Fermer</button>
          </div>
        </div>
      ) : null}
    </main>
  );
}
