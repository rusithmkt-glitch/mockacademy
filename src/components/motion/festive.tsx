"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { Badge } from "@/components/ui/badge";

/**
 * Seasonal cheer, on from New Year's Eve until 2 January. Everything is
 * decorative only: a gold-and-navy ribbon above the header, real confetti
 * behind the content, and a string of sparkles across the homepage hero.
 * Nothing moves for users who prefer reduced motion, and nothing captures
 * clicks.
 */
export function inFestiveSeason(now = new Date()) {
  const month = now.getMonth();
  const day = now.getDate();
  // getMonth is 0-indexed: 11 = December, 0 = January. The window wraps the
  // year, so it spans 31 Dec through 2 Jan.
  return (month === 11 && day >= 31) || (month === 0 && day <= 2);
}

/** The year being welcomed: next year while still in December, else this one. */
export function festiveYear(now = new Date()) {
  return now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
}

/**
 * Hydration-safe season flag: server renders false, the client switches to
 * the real date check after mount.
 */
function useFestiveSeason() {
  return useSyncExternalStore(
    () => () => {},
    () => inFestiveSeason(),
    () => false,
  );
}

/** Thin gold-and-navy celebratory stripe across the very top of the viewport. */
export function FestiveRibbon() {
  const show = useFestiveSeason();
  if (!show) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[5px]"
      style={{
        background:
          "repeating-linear-gradient(115deg, #1F2B59 0 16px, #F2C230 16px 26px, #1F2B59 26px 42px, #EE3F80 42px 48px)",
      }}
    />
  );
}

const confettiColors = ["#F2C230", "#EE3F80", "#A65EA4", "#3E7B5A", "#1F2B59"];

/**
 * Confetti overlay with two depth layers: far pieces are small, dim and slow;
 * near pieces are larger, brighter and quicker. Each strip tumbles (spin) as it
 * falls and sways side to side. Built imperatively with GSAP after mount so the
 * date gate never causes a hydration mismatch.
 */
export function FestiveConfetti() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || !inFestiveSeason()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const isNarrow = window.innerWidth < 768;
      const layers = [
        { count: isNarrow ? 20 : 40, size: [5, 9], opacity: [0.5, 0.75], dur: [14, 24] },
        { count: isNarrow ? 14 : 26, size: [9, 15], opacity: [0.85, 1], dur: [8, 14] },
      ];

      for (const spec of layers) {
        for (let i = 0; i < spec.count; i += 1) {
          const piece = document.createElement("span");
          const size = spec.size[0] + Math.random() * (spec.size[1] - spec.size[0]);
          const width = size * (0.45 + Math.random() * 0.35);
          piece.style.position = "absolute";
          piece.style.width = `${width}px`;
          piece.style.height = `${size}px`;
          piece.style.borderRadius = "2px";
          piece.style.background = confettiColors[i % confettiColors.length];
          piece.style.top = "-4vh";
          piece.style.left = `${Math.random() * 100}vw`;
          layer.appendChild(piece);

          const spin = (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 720);
          gsap.set(piece, { opacity: 0, rotation: Math.random() * 360 });
          gsap.to(piece, {
            y: "108vh",
            x: `+=${(Math.random() - 0.5) * 180}`,
            rotation: `+=${spin}`,
            opacity:
              spec.opacity[0] +
              Math.random() * (spec.opacity[1] - spec.opacity[0]),
            duration: spec.dur[0] + Math.random() * (spec.dur[1] - spec.dur[0]),
            ease: "none",
            repeat: -1,
            delay: Math.random() * 14,
          });
          gsap.to(piece, {
            x: `+=${20 + Math.random() * 40}`,
            duration: 2 + Math.random() * 2.5,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }
      }
    }, layer);

    return () => {
      ctx.revert();
      layer.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    />
  );
}

const sparkColors = ["#F2C230", "#F2C230", "#EE3F80", "#F2C230", "#A65EA4"];

/** A four-point sparkle centred on the origin, sized in user units. */
const SPARKLE_PATH =
  "M0 -7 L1.9 -1.9 L7 0 L1.9 1.9 L0 7 L-1.9 1.9 L-7 0 L-1.9 -1.9 Z";

/**
 * A string of sparkles slung across the hero. The wire renders statically;
 * sparkles are placed along the path after mount and twinkle via GSAP.
 */
export function FestiveGarland() {
  const show = useFestiveSeason();
  const pathRef = useRef<SVGPathElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const [sparks, setSparks] = useState<{ x: number; y: number; s: number }[]>([]);

  useEffect(() => {
    const path = pathRef.current;
    if (!show || !path) return;
    const total = path.getTotalLength();
    const count = 16;
    const points = Array.from({ length: count }, (_, i) => {
      const t = (i + 0.5) / count;
      const p = path.getPointAtLength(total * t);
      return { x: p.x, y: p.y, s: 0.75 + Math.random() * 0.55 };
    });
    setSparks(points);
  }, [show]);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || !sparks.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(group.querySelectorAll("path"), {
        opacity: 0.3,
        duration: () => 0.8 + Math.random() * 1.4,
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.18, from: "random" },
        ease: "sine.inOut",
      });
    }, group);
    return () => ctx.revert();
  }, [sparks]);

  if (!show) return null;

  return (
    <svg
      viewBox="0 0 1200 110"
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 w-full sm:h-28"
    >
      <path
        ref={pathRef}
        d="M-20 8 C 200 62, 420 66, 620 30 C 820 -6, 1020 30, 1220 64"
        fill="none"
        stroke="#1F2B59"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <g ref={groupRef}>
        {sparks.map((spark, index) => (
          <path
            key={`${spark.x}-${index}`}
            transform={`translate(${spark.x} ${spark.y}) scale(${spark.s})`}
            d={SPARKLE_PATH}
            fill={sparkColors[index % sparkColors.length]}
            style={{
              filter: `drop-shadow(0 0 5px ${sparkColors[index % sparkColors.length]})`,
            }}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * One-line seasonal greeting for the homepage hero. Appears after mount
 * during the season, next to the standing hero badge.
 */
export function FestiveBadge() {
  const show = useFestiveSeason();
  if (!show) return null;

  return (
    <Badge tone="gold" className="px-3.5 py-1.5 text-[0.66rem] uppercase tracking-[0.14em]">
      <svg
        viewBox="0 0 24 24"
        className="size-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" />
      </svg>
      Happy {festiveYear()} — new year, new skills
    </Badge>
  );
}
