"use client";
import { motion } from "framer-motion";

const SIZE = 480;
const PALETTE = ["#1F4D3E", "#C9A24B", "#2F6B54", "#E4CB9A", "#3D7F65", "#B08A3E"];

const polar = (cx, cy, r, a) => { const t = ((a - 90) * Math.PI) / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
const wedge = (cx, cy, r, s, e) => {
  const [x1, y1] = polar(cx, cy, r, s); const [x2, y2] = polar(cx, cy, r, e);
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${e - s > 180 ? 1 : 0} 1 ${x2} ${y2} Z`;
};
function ink(hex) {
  const h = hex.replace("#", ""); const n = parseInt(h, 16);
  const b = (((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000;
  return b > 145 ? "#122A22" : "#FAF7F1";
}

/** Angle final (degrés, tours complets inclus) pour que le segment `index` s'arrête sous le repère du haut. */
export function targetRotation(current, index, count, turns = 6) {
  const seg = 360 / count;
  const jitter = (Math.random() - 0.5) * seg * 0.5;
  const target = (((360 - (index * seg + seg / 2) - jitter) % 360) + 360) % 360;
  return Math.ceil(current / 360) * 360 + 360 * turns + target;
}

export default function Wheel({ segments, rotation, onSpinEnd, animating }) {
  const count = Math.max(segments.length, 1);
  const seg = 360 / count;
  const c = SIZE / 2;
  const r = SIZE / 2 - 1;
  return (
    <div className="relative aspect-square w-full select-none">
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: rotation }}
        transition={{ duration: 5.6, ease: [0.12, 0.78, 0.08, 1] }}
        onAnimationComplete={() => { if (animating) onSpinEnd(); }}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full" role="img" aria-label="Roue de la fortune">
          {segments.map((p, i) => {
            const s = i * seg; const mid = s + seg / 2; const fill = PALETTE[i % PALETTE.length];
            return (
              <g key={p.id}>
                <path d={wedge(c, c, r, s, s + seg)} fill={fill} stroke="rgba(250,247,241,0.55)" strokeWidth="1.4" />
                <g transform={`rotate(${mid} ${c} ${c})`}>
                  {p.imageUrl ? (
                    <>
                      <clipPath id={`clip-${p.id}`}><circle cx={c} cy={c - r + 62} r="30" /></clipPath>
                      <circle cx={c} cy={c - r + 62} r="32" fill="#FAF7F1" />
                      <image href={p.imageUrl} x={c - 30} y={c - r + 32} width="60" height="60" clipPath={`url(#clip-${p.id})`} preserveAspectRatio="xMidYMid slice" />
                    </>
                  ) : null}
                  <text x={c} y={c - r + 118} textAnchor="middle" fill={ink(fill)} style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: count > 8 ? 10.5 : count > 6 ? 12 : 15, fontWeight: 600 }}>
                    {p.name.length > 16 ? `${p.name.slice(0, 15)}…` : p.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="flex h-[27%] w-[27%] flex-col items-center justify-center rounded-full border border-[#C9A24B]/60 bg-[#FAF7F1] shadow-[0_12px_30px_-14px_rgba(18,42,34,0.45)]">
          <span className="font-heading text-xl leading-none tracking-tight text-[#122A22] sm:text-2xl">OK</span>
          <span className="mt-1 text-[7px] uppercase tracking-[0.24em] text-[#8A6B2B] sm:text-[8px]">Parapharmacie</span>
        </div>
      </div>
    </div>
  );
}
