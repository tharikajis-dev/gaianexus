"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { Spa, Science, WaterDrop } from "@mui/icons-material";

/** True when we should not run pointer-driven motion. */
function motionOK() {
  if (typeof window === "undefined") return false;
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.matchMedia("(pointer: fine)").matches
  );
}

/** Pause CSS animations inside `el` while it is off-screen. */
function pauseOffscreen(el: HTMLElement) {
  const io = new IntersectionObserver(
    ([entry]) => el.classList.toggle("gaia-paused", !entry.isIntersecting),
    { threshold: 0.02 },
  );
  io.observe(el);
  return () => io.disconnect();
}

/* ───────────────────────── Hero 3D depth scene ─────────────────────────
   Floating leaf / seed / pollen particles at different translateZ depths,
   a tree-logo medallion with rotating 3D orbit rings, and gentle
   pointer-move parallax. Decorative only: aria-hidden, pointer-events none.
   ──────────────────────────────────────────────────────────────────────── */

type Particle = {
  left: string;
  top: string;
  size: number;
  depth: number;
  delay: string;
  duration: string;
  kind: "leaf" | "seed" | "pollen";
  opacity: number;
};

const PARTICLES: Particle[] = [
  { left: "4%", top: "78%", size: 18, depth: 60, delay: "0s", duration: "13s", kind: "leaf", opacity: 0.5 },
  { left: "10%", top: "88%", size: 7, depth: 120, delay: "2.1s", duration: "10s", kind: "pollen", opacity: 0.8 },
  { left: "16%", top: "70%", size: 11, depth: -40, delay: "4s", duration: "15s", kind: "seed", opacity: 0.45 },
  { left: "24%", top: "92%", size: 6, depth: 90, delay: "1.2s", duration: "9s", kind: "pollen", opacity: 0.7 },
  { left: "33%", top: "82%", size: 15, depth: 30, delay: "5.4s", duration: "14s", kind: "leaf", opacity: 0.4 },
  { left: "42%", top: "90%", size: 8, depth: 140, delay: "0.7s", duration: "11s", kind: "seed", opacity: 0.75 },
  { left: "50%", top: "74%", size: 6, depth: -70, delay: "3.3s", duration: "12s", kind: "pollen", opacity: 0.5 },
  { left: "57%", top: "86%", size: 17, depth: 80, delay: "6.1s", duration: "13.5s", kind: "leaf", opacity: 0.55 },
  { left: "64%", top: "68%", size: 9, depth: -30, delay: "1.8s", duration: "10.5s", kind: "seed", opacity: 0.5 },
  { left: "71%", top: "90%", size: 6, depth: 130, delay: "4.6s", duration: "9.5s", kind: "pollen", opacity: 0.85 },
  { left: "78%", top: "80%", size: 14, depth: 50, delay: "2.7s", duration: "14.5s", kind: "leaf", opacity: 0.45 },
  { left: "85%", top: "92%", size: 10, depth: 100, delay: "0.4s", duration: "11.5s", kind: "seed", opacity: 0.7 },
  { left: "91%", top: "72%", size: 7, depth: -50, delay: "5s", duration: "12.5s", kind: "pollen", opacity: 0.55 },
  { left: "95%", top: "86%", size: 16, depth: 70, delay: "3.8s", duration: "13s", kind: "leaf", opacity: 0.5 },
  { left: "47%", top: "95%", size: 12, depth: 110, delay: "7s", duration: "12s", kind: "leaf", opacity: 0.6 },
  { left: "28%", top: "66%", size: 6, depth: -90, delay: "6.6s", duration: "10s", kind: "pollen", opacity: 0.45 },
];

export function Hero3DScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stopPausing = pauseOffscreen(el);
    if (!motionOK()) return stopPausing;

    let raf = 0;
    const onMove = (e: globalThis.PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        if (e.clientY < r.top || e.clientY > r.bottom) return;
        const mx = ((e.clientX - r.left) / r.width - 0.5) * 2; // -1..1
        const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
        el.style.setProperty("--mx", mx.toFixed(3));
        el.style.setProperty("--my", my.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      stopPausing();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className="gaia-hero3d" aria-hidden="true">
      <div className="gaia-hero3d-layer">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className={`gaia-particle gaia-particle--${p.kind}`}
            style={
              {
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.kind === "leaf" ? p.size * 0.62 : p.size,
                opacity: p.opacity,
                animationDelay: p.delay,
                animationDuration: p.duration,
                "--depth": `${p.depth}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Logo medallion with rotating 3D orbit rings */}
      <div className="gaia-medallion-wrap">
        <div className="gaia-medallion">
          <span className="gaia-orbit gaia-orbit--x">
            <span className="gaia-orbit-dot gaia-orbit-dot--leaf" />
          </span>
          <span className="gaia-orbit gaia-orbit--y">
            <span className="gaia-orbit-dot gaia-orbit-dot--pollen" />
          </span>
          <span className="gaia-orbit gaia-orbit--z">
            <span className="gaia-orbit-dot gaia-orbit-dot--seed" />
          </span>
          <span className="gaia-medallion-core">
            <Image
              src="/assets/gaia-nexus-logo.png"
              alt=""
              width={104}
              height={104}
              style={{ objectFit: "contain" }}
            />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── Living-soil 3D strata ─────────────────────────
   Isometric layered stack — canopy / topsoil / roots+microbes / water —
   that separates when scrolled into view and tilts with the pointer.
   Labels reuse the existing translated pillar copy only.
   ──────────────────────────────────────────────────────────────────────── */

export type SoilItem = { title: string; body: string };

export function LivingSoil3D({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: SoilItem[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stopPausing = pauseOffscreen(el);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("gaia-soil--inview");
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      stopPausing();
      io.disconnect();
    };
  }, []);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !motionOK()) return;
    const r = el.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    el.style.setProperty("--soil-ry", `${(mx * 9).toFixed(2)}deg`);
    el.style.setProperty("--soil-rx", `${(-my * 7).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--soil-ry", "0deg");
    el.style.setProperty("--soil-rx", "0deg");
  };

  const icons = [<Spa key="spa" />, <Science key="sci" />, <WaterDrop key="water" />];
  const layerClass = ["gaia-soil-layer--topsoil", "gaia-soil-layer--microbes", "gaia-soil-layer--water"];

  return (
    <div
      ref={ref}
      className="gaia-soil"
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="gaia-soil-scene" aria-hidden="true">
        <div className="gaia-soil-stack">
          {/* water table (deepest) */}
          <div className="gaia-soil-layer gaia-soil-layer--water">
            <span className="gaia-soil-shimmer" />
          </div>
          {/* roots + microbes */}
          <div className="gaia-soil-layer gaia-soil-layer--microbes">
            <span className="gaia-root gaia-root--1" />
            <span className="gaia-root gaia-root--2" />
            <span className="gaia-root gaia-root--3" />
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="gaia-microbe"
                style={
                  {
                    left: `${8 + ((i * 67) % 84)}%`,
                    top: `${10 + ((i * 41) % 78)}%`,
                    animationDelay: `${(i % 7) * 0.45}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          {/* nutrient topsoil */}
          <div className="gaia-soil-layer gaia-soil-layer--topsoil" />
          {/* living canopy */}
          <div className="gaia-soil-layer gaia-soil-layer--canopy">
            <span className="gaia-sprout">
              <Spa sx={{ fontSize: 44, color: "#E7D3A7" }} />
            </span>
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className="gaia-canopy-leaf"
                style={
                  {
                    left: `${6 + ((i * 53) % 86)}%`,
                    top: `${8 + ((i * 37) % 80)}%`,
                    animationDelay: `${(i % 5) * 0.6}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </div>
      </div>

      <div className="gaia-soil-copy">
        <p className="gaia-soil-eyebrow">{eyebrow}</p>
        <h3 className="gaia-soil-title">{title}</h3>
        <ul className="gaia-soil-legend">
          {items.map((item, i) => (
            <li key={item.title}>
              <span className={`gaia-soil-chip ${layerClass[i] ?? ""}`}>{icons[i]}</span>
              <span>
                <strong>{item.title}</strong>
                <small>{item.body}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────────── Outcomes: golden contour field / root network ─────────────
   Animated topographic contour lines (terraced paddy) plus a glowing
   nutrient/root network over the re-graded current BG photo, with curved
   horizon edges. Decorative only; pauses off-screen, reduced-motion safe.
   ──────────────────────────────────────────────────────────────────────── */

const CONTOURS = [
  "M-60,150 C220,80 430,210 730,150 C1030,90 1240,190 1500,120",
  "M-60,230 C240,160 460,290 760,225 C1060,160 1260,270 1500,200",
  "M-60,320 C260,245 480,380 790,310 C1100,240 1290,360 1500,290",
  "M-60,420 C280,340 510,480 820,405 C1130,330 1320,460 1500,390",
  "M-60,530 C300,445 540,590 850,510 C1160,430 1350,565 1500,495",
  "M-60,650 C320,560 570,710 880,625 C1190,540 1380,680 1500,610",
  "M-60,780 C340,685 600,840 910,750 C1220,660 1400,805 1500,735",
];

const NODES: Array<[number, number, number]> = [
  [150, 700, 0], [330, 610, 0.7], [520, 680, 1.4], [700, 580, 0.4],
  [880, 660, 1.1], [1060, 570, 1.8], [1240, 650, 0.9], [1380, 560, 1.6],
  [240, 790, 1.2], [620, 780, 0.2], [980, 770, 1.5], [1300, 760, 0.6],
];

export function OutcomesBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return pauseOffscreen(el);
  }, []);

  return (
    <div ref={ref} className="gaia-outcomes-backdrop" aria-hidden="true">
      <svg
        className="gaia-outcomes-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        {CONTOURS.map((d, i) => (
          <path
            key={d}
            className="gaia-contour"
            d={d}
            style={{ opacity: 0.16 + (i % 3) * 0.09, animationDelay: `${i * -3.2}s` }}
          />
        ))}
        <path
          className="gaia-rootline"
          d="M150,700 L330,610 L520,680 L700,580 L880,660 L1060,570 L1240,650 L1380,560"
        />
        <path
          className="gaia-rootline gaia-rootline--soft"
          d="M240,790 L520,680 L620,780 L880,660 L980,770 L1240,650 L1300,760"
        />
        {NODES.map(([cx, cy, delay], i) => (
          <g key={i}>
            <circle className="gaia-node-halo" cx={cx} cy={cy} r="17" style={{ animationDelay: `${delay}s` }} />
            <circle className="gaia-node" cx={cx} cy={cy} r="4.5" style={{ animationDelay: `${delay}s` }} />
          </g>
        ))}
      </svg>
      <svg className="gaia-horizon gaia-horizon--top" viewBox="0 0 1440 80" preserveAspectRatio="none" focusable="false">
        <path d="M0,0 L1440,0 L1440,18 C1080,74 720,6 380,44 C220,62 90,58 0,34 Z" />
      </svg>
      <svg className="gaia-horizon gaia-horizon--bottom" viewBox="0 0 1440 80" preserveAspectRatio="none" focusable="false">
        <path d="M0,80 L1440,80 L1440,46 C1100,-8 760,66 420,30 C240,12 100,20 0,48 Z" />
      </svg>
    </div>
  );
}

/* ───────────────────── 3D tilt wrapper (product cards) ────────────────── */

export function TiltCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !motionOK()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--tilt-ry", `${((px - 0.5) * 13).toFixed(2)}deg`);
    el.style.setProperty("--tilt-rx", `${((0.5 - py) * 11).toFixed(2)}deg`);
    el.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-o", "1");
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-ry", "0deg");
    el.style.setProperty("--tilt-rx", "0deg");
    el.style.setProperty("--glare-o", "0");
  };

  return (
    <div
      ref={ref}
      className="gaia-tilt"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      <div className="gaia-tilt-inner">
        {children}
        <span className="gaia-tilt-glare" aria-hidden="true" />
      </div>
    </div>
  );
}
