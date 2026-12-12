"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { FloorKind, FloorPlan, Furniture } from "@/components/landingpage/ace-crossroads/lib/data";

/* Plan space is 400 × 300 units; rooms sit inside 20…380 × 20…280. */
const PLAN_W = 400;
const PLAN_H = 300;
const SLAB = 6;
const WALL_OUT = 38;
const WALL_IN = 30;
const WALL_T = 4;
const BOUNDS = { x1: 20, y1: 20, x2: 380, y2: 280 };
const ENTRY = { x1: 176, x2: 224 };

const VIEW_3D = { rx: 56, rz: -36 };

/** Darken (amt < 0) or lighten a hex colour. */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c + (amt < 0 ? c * amt : (255 - c) * amt))));
  return `rgb(${f((n >> 16) & 255)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}

const floorTexture: Record<FloorKind, string> = {
  marble:
    "repeating-linear-gradient(0deg, rgba(120,110,95,0.10) 0 1px, transparent 1px 30px), repeating-linear-gradient(90deg, rgba(120,110,95,0.10) 0 1px, transparent 1px 30px), linear-gradient(135deg, #f4f0ea, #e5ded3)",
  wood: "repeating-linear-gradient(90deg, #c69c6d 0 9px, #b78b5c 9px 10px, #cda679 10px 19px, #ba8f60 19px 20px)",
  darkwood: "repeating-linear-gradient(90deg, #8a6446 0 9px, #77553a 9px 10px, #93704f 10px 19px, #7b5a3f 19px 20px)",
  carpet: "repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 5px), linear-gradient(#80838a, #74777e)",
  tile: "repeating-linear-gradient(0deg, rgba(0,0,0,0.08) 0 1px, transparent 1px 16px), repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0 1px, transparent 1px 16px), #e8ebee",
  concrete: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 60%), linear-gradient(#cdc8c0, #bfb9b0)",
};

const P3D: CSSProperties = { transformStyle: "preserve-3d" };

/** Extruded block: top + four sides, shaded for a lit look. */
function Block({
  x,
  y,
  w,
  d,
  h,
  z = 0,
  color,
  top,
  round,
  glass,
}: Furniture & { top?: string; glass?: boolean }) {
  const ns = glass ? "rgba(170,205,225,0.28)" : shade(color, -0.12);
  const ew = glass ? "rgba(150,190,215,0.22)" : shade(color, -0.26);
  const face: CSSProperties = { position: "absolute", backfaceVisibility: "visible" };
  if (round) {
    // Cylinder approximation: stacked discs
    const layers = 5;
    return (
      <div className="pointer-events-none absolute" style={{ ...P3D, left: x, top: y, width: w, height: d, transform: `translateZ(${z}px)` }}>
        {Array.from({ length: layers }).map((_, i) => (
          <div
            key={i}
            style={{
              ...face,
              inset: 0,
              borderRadius: "50%",
              background: i === layers - 1 ? top ?? color : shade(color, -0.22),
              transform: `translateZ(${(h * (i + 1)) / layers}px)`,
            }}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="pointer-events-none absolute" style={{ ...P3D, left: x, top: y, width: w, height: d, transform: `translateZ(${z}px)` }}>
      <div style={{ ...face, left: 0, top: 0, width: w, height: h, background: ns, transformOrigin: "top", transform: "rotateX(90deg)" }} />
      <div style={{ ...face, left: 0, top: d, width: w, height: h, background: ns, transformOrigin: "top", transform: "rotateX(90deg)" }} />
      <div style={{ ...face, left: 0, top: 0, width: h, height: d, background: ew, transformOrigin: "left", transform: "rotateY(-90deg)" }} />
      <div style={{ ...face, left: w, top: 0, width: h, height: d, background: ew, transformOrigin: "left", transform: "rotateY(-90deg)" }} />
      <div
        style={{
          ...face,
          inset: 0,
          background: glass ? "rgba(200,225,240,0.35)" : top ?? color,
          transform: `translateZ(${h}px)`,
          borderRadius: 1,
        }}
      />
    </div>
  );
}

type Seg = { o: "h" | "v"; c: number; a: number; b: number; outer: boolean };

/** Merge room edges into continuous walls, then cut doorways and the entrance. */
function buildWalls(plan: FloorPlan) {
  const raw: Seg[] = [];
  plan.rooms.forEach((r) => {
    raw.push({ o: "h", c: r.y, a: r.x, b: r.x + r.w, outer: false });
    raw.push({ o: "h", c: r.y + r.h, a: r.x, b: r.x + r.w, outer: false });
    raw.push({ o: "v", c: r.x, a: r.y, b: r.y + r.h, outer: false });
    raw.push({ o: "v", c: r.x + r.w, a: r.y, b: r.y + r.h, outer: false });
  });
  // Union collinear segments
  const groups = new Map<string, Seg[]>();
  raw.forEach((s) => {
    const k = `${s.o}:${s.c}`;
    groups.set(k, [...(groups.get(k) ?? []), s]);
  });
  const merged: Seg[] = [];
  groups.forEach((list) => {
    list.sort((p, q) => p.a - q.a);
    let cur = { ...list[0] };
    for (const s of list.slice(1)) {
      if (s.a <= cur.b) cur.b = Math.max(cur.b, s.b);
      else {
        merged.push(cur);
        cur = { ...s };
      }
    }
    merged.push(cur);
  });
  merged.forEach((s) => {
    s.outer =
      (s.o === "h" && (s.c === BOUNDS.y1 || s.c === BOUNDS.y2)) || (s.o === "v" && (s.c === BOUNDS.x1 || s.c === BOUNDS.x2));
  });

  // Cut openings
  const out: (Seg & { glass?: boolean })[] = [];
  merged.forEach((s) => {
    const isFront = s.o === "h" && s.c === BOUNDS.y2;
    if (isFront) {
      if (s.a < ENTRY.x1) out.push({ ...s, b: Math.min(s.b, ENTRY.x1), glass: plan.glassFront });
      if (s.b > ENTRY.x2) out.push({ ...s, a: Math.max(s.a, ENTRY.x2), glass: plan.glassFront });
      return;
    }
    if (!s.outer && s.b - s.a > 60) {
      const mid = (s.a + s.b) / 2;
      out.push({ ...s, b: mid - 13 }, { ...s, a: mid + 13 });
      return;
    }
    out.push(s);
  });
  return out;
}

export default function FloorPlan3D({ plan, onRoom }: { plan: FloorPlan; onRoom?: (label: string | null, sqft: number) => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [view, setView] = useState(VIEW_3D);
  const [dragging, setDragging] = useState(false);
  const [built, setBuilt] = useState(false);
  const [hoverRoom, setHoverRoom] = useState<string | null>(null);
  const drag = useRef<{ x: number; y: number; rx: number; rz: number } | null>(null);

  const walls = useMemo(() => buildWalls(plan), [plan]);
  const totalArea = useMemo(() => plan.rooms.reduce((s, r) => s + r.w * r.h, 0), [plan]);

  // Fit the model to the frame
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setScale(Math.max(0.45, Math.min(width / 490, height / 390)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // "Rise" animation on plan change: walls grow up from the slab
  useEffect(() => {
    setBuilt(false);
    const t = window.setTimeout(() => setBuilt(true), 60);
    return () => window.clearTimeout(t);
  }, [plan.key]);

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, rx: view.rx, rz: view.rz };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    setView({
      rz: d.rz + (e.clientX - d.x) * 0.35,
      rx: Math.max(0, Math.min(72, d.rx - (e.clientY - d.y) * 0.25)),
    });
  };
  const onUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const roomSqft = (w: number, h: number) => Math.round(((w * h) / totalArea) * plan.carpetMid / 5) * 5;

  return (
    <div className="relative h-full w-full">
      <div
        ref={frame}
        data-cursor="Drag"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={`relative flex h-full w-full touch-none select-none items-center justify-center overflow-hidden ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ perspective: "1800px", perspectiveOrigin: "50% 40%" }}
      >
        <div
          className={dragging ? "" : "transition-transform duration-[1100ms] ease-luxe"}
          style={{
            ...P3D,
            width: PLAN_W,
            height: PLAN_H,
            transform: `scale(${scale}) rotateX(${view.rx}deg) rotateZ(${view.rz}deg)`,
          }}
        >
          {/* Ground shadow */}
          <div
            className="pointer-events-none absolute rounded-[24px]"
            style={{ left: 10, top: 18, width: 380, height: 280, background: "rgba(25,31,38,0.35)", filter: "blur(18px)", transform: "translateZ(-2px)" }}
          />
          {/* Slab */}
          <Block x={10} y={10} w={380} d={280} h={SLAB} color="#d8d1c5" top="#e9e3d9" />

          {/* Floors (interactive) */}
          {plan.rooms.map((r) => {
            const active = hoverRoom === r.label;
            return (
              <div
                key={r.label}
                onPointerEnter={() => {
                  setHoverRoom(r.label);
                  onRoom?.(r.label, roomSqft(r.w, r.h));
                }}
                onPointerLeave={() => {
                  setHoverRoom((h) => (h === r.label ? null : h));
                  onRoom?.(null, 0);
                }}
                className="absolute flex items-center justify-center transition-[box-shadow,filter] duration-300"
                style={{
                  left: r.x,
                  top: r.y,
                  width: r.w,
                  height: r.h,
                  background: floorTexture[r.floor],
                  transform: `translateZ(${SLAB + 0.5}px)`,
                  boxShadow: active ? "inset 0 0 0 3px #a0725b, inset 0 0 40px rgba(160,114,91,0.45)" : "inset 0 0 18px rgba(0,0,0,0.12)",
                  filter: active ? "brightness(1.08)" : "none",
                }}
              />
            );
          })}

          {/* Walls + furniture rise together */}
          <div
            className="pointer-events-none absolute inset-0 transition-transform duration-[1200ms] ease-luxe"
            style={{ ...P3D, transform: `translateZ(${SLAB}px) scale3d(1, 1, ${built ? 1 : 0.02})`, transformOrigin: "center" }}
          >
            {plan.furniture.map((f, i) => (
              <Block key={i} {...f} />
            ))}
            {walls.map((s, i) => {
              const h = s.glass ? WALL_OUT - 4 : s.outer ? WALL_OUT : WALL_IN;
              return s.o === "h" ? (
                <Block
                  key={`w${i}`}
                  x={s.a - WALL_T / 2}
                  y={s.c - WALL_T / 2}
                  w={s.b - s.a + WALL_T}
                  d={WALL_T}
                  h={h}
                  color="#f1ece4"
                  top={s.glass ? undefined : "#2d3138"}
                  glass={s.glass}
                />
              ) : (
                <Block
                  key={`w${i}`}
                  x={s.c - WALL_T / 2}
                  y={s.a - WALL_T / 2}
                  w={WALL_T}
                  d={s.b - s.a + WALL_T}
                  h={h}
                  color="#f1ece4"
                  top="#2d3138"
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
