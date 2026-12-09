"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { asset } from "@/lib/asset";

/** Pulls toward the pointer a little; springs back on leave. Fine pointers only. */
export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.4 });

  return (
    <motion.span
      ref={ref}
      className="inline-flex"
      style={{ x, y }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse" || !ref.current) return;
        const box = ref.current.getBoundingClientRect();
        x.set((event.clientX - (box.left + box.width / 2)) * strength);
        y.set((event.clientY - (box.top + box.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Over anything marked data-tap, the cursor becomes a fingertip and leaves a ripple on press. */
export function TapCursor() {
  const [enabled, setEnabled] = useState(false);
  const [over, setOver] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    setEnabled(fine.matches && !calm.matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as Element | null;
      setOver(Boolean(target?.closest?.("[data-tap]")));
    };
    const down = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest?.("[data-tap]")) return;
      const id = performance.now();
      setRipples((list) => [...list.slice(-3), { id, x: event.clientX, y: event.clientY }]);
      window.setTimeout(() => setRipples((list) => list.filter((r) => r.id !== id)), 600);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[80]">
      <motion.div
        className="absolute -ml-5 -mt-5 size-10 rounded-full border-2 border-white/90 bg-white/20 shadow-[0_2px_12px_rgba(0,0,0,0.35)] backdrop-blur-[1px]"
        style={{ x: sx, y: sy }}
        animate={{ scale: over ? 1 : 0, opacity: over ? 1 : 0 }}
        transition={{ duration: 0.18 }}
      />
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="absolute -ml-6 -mt-6 size-12 rounded-full border-2 border-white"
          style={{ left: r.x, top: r.y }}
          initial={{ scale: 0.4, opacity: 0.9 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

/** Flat CSS phone: used where 3D is not loaded, and for the story, simulator and roles scenes. */
export function PhoneFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`device ${className}`}>
      <div className="device-screen">
        {children}
        <span
          aria-hidden
          className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[30%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}

export function Screen({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <Image
      src={asset(src)}
      alt={alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 320px, 60vw"
      className="object-cover object-top"
    />
  );
}
