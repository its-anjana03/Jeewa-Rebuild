"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import pinsData from "@/content/map-pins.json";
import { destinations } from "@/content/site";
import { cn } from "@/lib/utils";

const W = pinsData.width;
const H = pinsData.height;
const pins = pinsData.pins as Record<string, { x: number; y: number }>;
const O = pins.origin;
const ease = [0.16, 1, 0.3, 1] as const;

function arcPath(to: { x: number; y: number }) {
  const mx = (O.x + to.x) / 2;
  const dist = Math.hypot(to.x - O.x, to.y - O.y);
  const my = Math.min(O.y, to.y) - dist * 0.32;
  return `M ${O.x} ${O.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

const routes = destinations.flatMap((d) =>
  d.cities.map((c) => {
    const p = pins[`${d.slug}:${c.name}`];
    return { dest: d.slug, city: c.name, office: !!c.office, p, path: arcPath(p) };
  }),
);

type Pad = { top: number; right: number; bottom: number; left: number };

/**
 * Dotted world map that frames Sri Lanka and the selected destination like a camera.
 * `pad` is the share of the frame kept clear on each side (for copy or cards laid over it).
 */
export function RouteMap({
  selected,
  pad = { top: 0.12, right: 0.1, bottom: 0.12, left: 0.1 },
  minWidth = 70,
  labels = true,
  dotOpacity = 0.24,
  initialAspect,
  className,
}: {
  selected: string;
  pad?: Pad;
  minWidth?: number;
  labels?: boolean;
  dotOpacity?: number;
  /** Known frame shape (e.g. 16 / 11). Lets the map render correctly before it is measured, with no layout shift. */
  initialAspect?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 800, h: 800 / (initialAspect ?? 1.6) });
  const [measured, setMeasured] = useState(!!initialAspect);
  // the camera only glides after the first framing is on screen
  const [settled, setSettled] = useState(false);
  const measuredRef = useRef(!!initialAspect);
  const aspect = size.w / size.h;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      if (width && height) {
        // ignore tiny changes (scrollbar appearing, sub-pixel rounding) so the map never jumps after load
        setSize((prev) => (!measuredRef.current || Math.abs(prev.w - width) / prev.w > 0.04 || Math.abs(prev.h - height) / prev.h > 0.04 ? { w: width, h: height } : prev));
        measuredRef.current = true;
        setMeasured(true);
        requestAnimationFrame(() => requestAnimationFrame(() => setSettled(true)));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* The camera: fit origin + destination cities into the padded frame, keeping the frame's aspect. */
  const view = useMemo(() => {
    const pts = [O, ...routes.filter((r) => r.dest === selected).map((r) => r.p)];
    // include the top of the arcs so curves are never cropped
    const arcTop = Math.min(...routes.filter((r) => r.dest === selected).map((r) => Math.min(O.y, r.p.y) - Math.hypot(r.p.x - O.x, r.p.y - O.y) * 0.16));
    let x0 = Math.min(...pts.map((p) => p.x));
    let x1 = Math.max(...pts.map((p) => p.x));
    const y0 = Math.min(arcTop, ...pts.map((p) => p.y));
    const y1 = Math.max(...pts.map((p) => p.y));
    if (x1 - x0 < minWidth) {
      const c = (x0 + x1) / 2;
      x0 = c - minWidth / 2;
      x1 = c + minWidth / 2;
    }
    const innerW = 1 - pad.left - pad.right;
    const innerH = 1 - pad.top - pad.bottom;
    const cw = x1 - x0;
    const ch = y1 - y0;
    let w = cw / innerW;
    let h = ch / innerH;
    if (w / h > aspect) h = w / aspect;
    else w = h * aspect;
    // centre the content inside the padded area
    const x = x0 - pad.left * w - (w * innerW - cw) / 2;
    const y = y0 - pad.top * h - (h * innerH - ch) / 2;
    return { x, y, w, h };
  }, [selected, aspect, pad.left, pad.right, pad.top, pad.bottom, minWidth]);
  const unit = view.w / size.w; // map units per screen pixel

  const layer = {
    width: `${(W / view.w) * 100}%`,
    height: `${(H / view.h) * 100}%`,
    left: `${(-view.x / view.w) * 100}%`,
    top: `${(-view.y / view.h) * 100}%`,
  };
  const at = (p: { x: number; y: number }) => ({ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` });

  return (
    <div ref={box} className={cn("relative overflow-hidden", className)} aria-hidden>
      {measured && (
      <motion.div className="absolute" initial={false} animate={layer} transition={{ duration: reduce || !settled ? 0 : 1.4, ease }}>
        <Image src="/images/world-dots.webp" alt="" fill unoptimized loading="eager" fetchPriority="high" className="object-fill" style={{ opacity: dotOpacity }} />
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          {routes.map((r) => (
            <path key={r.city} d={r.path} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.2} strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
          ))}
          <AnimatePresence>
            {routes
              .filter((r) => r.dest === selected)
              .map((r, i) => (
                <motion.path
                  key={`${selected}-${r.city}`}
                  d={r.path}
                  fill="none"
                  stroke="#fff"
                  strokeWidth={2.4 * unit}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.3 } }}
                  transition={{ duration: reduce ? 0 : 1.3, delay: reduce ? 0 : 0.35 + i * 0.15, ease }}
                />
              ))}
          </AnimatePresence>
        </svg>

        <span className="absolute -translate-x-1/2 -translate-y-1/2" style={at(O)}>
          <span className="block size-3.5 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.18)]" />
        </span>
        <span className="font-display absolute -translate-x-1/2 translate-y-3 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[12px] font-bold text-jeewa-900 shadow-sm" style={at(O)}>
          Jeewa Sri Lanka
        </span>

        {routes.map((r) => {
          const on = r.dest === selected;
          return (
            <span key={r.city} className="absolute -translate-x-1/2 -translate-y-1/2" style={at(r.p)}>
              {r.office && on && (
                <span className="absolute inset-0 m-auto size-3 rounded-full bg-logo-red [animation:ping-once_2.4s_cubic-bezier(0.25,1,0.5,1)_3] motion-reduce:hidden" />
              )}
              <span
                className={cn(
                  "relative block rounded-full transition-all duration-500",
                  r.office ? "size-3 bg-logo-red ring-2 ring-white" : on ? "size-3 bg-white" : "size-1.5 bg-white/50",
                )}
              />
              {labels && (
                <span
                  className={cn(
                    "font-display absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap text-[12px] font-semibold text-white transition-opacity duration-500",
                    on ? "opacity-100" : "opacity-0",
                  )}
                >
                  {r.office ? `Jeewa ${r.city}` : r.city}
                </span>
              )}
            </span>
          );
        })}
      </motion.div>
      )}
    </div>
  );
}
