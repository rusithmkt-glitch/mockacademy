"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { Badge } from "@/components/ui/badge";

/**
 * Seasonal cheer, on from 1 December until Boxing Day. Everything is
 * decorative only: a candy ribbon above the header, real snowfall behind the
 * content, and a string of lights across the homepage hero. Nothing moves
 * for users who prefer reduced motion, and nothing captures clicks.
 */
export function inFestiveSeason(now = new Date()) {
  const month = now.getMonth();
  const day = now.getDate();
  return month === 11 && day <= 26;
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

/** Thin candy-cane stripe across the very top of the viewport. */
export function FestiveRibbon() {
  const show = useFestiveSeason();
  if (!show) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[5px]"
      style={{
        background:
          "repeating-linear-gradient(115deg, #C9443F 0 14px, #FBF8F1 14px 22px, #3E7B5A 22px 36px, #FBF8F1 36px 44px)",
      }}
    />
  );
}

/**
 * Snowfall overlay with two depth layers: far flakes are small, dim and
 * slow; near flakes are larger, brighter and quicker. Built imperatively
 * with GSAP after mount so the date gate never causes a hydration mismatch.
 */
export function FestiveSnow() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || !inFestiveSeason()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const isNarrow = window.innerWidth < 768;
      const layers = [
        { count: isNarrow ? 18 : 34, size: [3, 6], opacity: [0.45, 0.65], dur: [16, 26] },
        { count: isNarrow ? 12 : 22, size: [7, 12], opacity: [0.7, 1], dur: [9, 15] },
      ];

      for (const spec of layers) {
        for (let i = 0; i < spec.count; i += 1) {
          const flake = document.createElement("span");
          const size = spec.size[0] + Math.random() * (spec.size[1] - spec.size[0]);
          flake.style.position = "absolute";
          flake.style.width = `${size}px`;
          flake.style.height = `${size}px`;
          flake.style.borderRadius = "9999px";
          flake.style.background = "#ffffff";
          flake.style.boxShadow = `0 0 ${size * 2.2}px rgba(255,255,255,0.9)`;
          flake.style.top = "-3vh";
          flake.style.left = `${Math.random() * 100}vw`;
          layer.appendChild(flake);

          gsap.set(flake, { opacity: 0 });
          gsap.to(flake, {
            y: "108vh",
            x: `+=${(Math.random() - 0.5) * 160}`,
            opacity:
              spec.opacity[0] +
              Math.random() * (spec.opacity[1] - spec.opacity[0]),
            duration: spec.dur[0] + Math.random() * (spec.dur[1] - spec.dur[0]),
            ease: "none",
            repeat: -1,
            delay: Math.random() * 14,
          });
          gsap.to(flake, {
            x: `+=${24 + Math.random() * 36}`,
            duration: 2.5 + Math.random() * 2.5,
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

const bulbColors = ["#F2C230", "#C9443F", "#A65EA4", "#3E7B5A", "#EE3F80"];

/**
 * A string of lights slung across the hero. The wire renders statically;
 * bulbs are placed along the path after mount and twinkle via GSAP.
 */
export function FestiveGarland() {
  const show = useFestiveSeason();
  const pathRef = useRef<SVGPathElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const [bulbs, setBulbs] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const path = pathRef.current;
    if (!show || !path) return;
    const total = path.getTotalLength();
    const count = 16;
    const points = Array.from({ length: count }, (_, i) => {
      const t = (i + 0.5) / count;
      const p = path.getPointAtLength(total * t);
      return { x: p.x, y: p.y };
    });
    setBulbs(points);
  }, [show]);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || !bulbs.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(group.querySelectorAll("circle"), {
        opacity: 0.35,
        duration: () => 0.8 + Math.random() * 1.4,
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.18, from: "random" },
        ease: "sine.inOut",
      });
    }, group);
    return () => ctx.revert();
  }, [bulbs]);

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
        stroke="#3E7B5A"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <g ref={groupRef}>
        {bulbs.map((bulb, index) => (
          <g key={`${bulb.x}-${index}`}>
            <line
              x1={bulb.x}
              y1={bulb.y}
              x2={bulb.x}
              y2={bulb.y + 9}
              stroke="#1F2B59"
              strokeWidth="1.4"
              opacity="0.55"
            />
            <circle
              cx={bulb.x}
              cy={bulb.y + 15}
              r="5.5"
              fill={bulbColors[index % bulbColors.length]}
              style={{
                filter: `drop-shadow(0 0 5px ${bulbColors[index % bulbColors.length]})`,
              }}
            />
          </g>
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
    <Badge tone="mint" className="px-3.5 py-1.5 text-[0.66rem] uppercase tracking-[0.14em]">
      <svg
        viewBox="0 0 24 24"
        className="size-3 text-plum"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 2v20M4 6l16 12M20 6L4 18M12 6l-3-3M12 6l3-3M12 18l-3 3M12 18l3 3" />
      </svg>
      Merry studying — happy holidays
    </Badge>
  );
}
