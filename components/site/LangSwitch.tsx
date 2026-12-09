"use client";

import { motion } from "motion/react";
import type { Locale } from "@/lib/portfolio";

const NAME: Record<Locale, string> = { en: "English", ar: "العربية" };
const CAPTION: Record<Locale, string> = { en: "Switching to", ar: "التحويل إلى" };
const ease = [0.22, 1, 0.36, 1] as const;
/** Timing multiplier; raise it to inspect the sequence frame by frame. */
const PACE = 1;
const t = (seconds: number) => seconds * PACE;

/**
 * Language switch overlay. Total 1150 ms:
 * 0–240 frosted layer in · 260–620 old name rolls out, new name rolls in ·
 * 520 locale swaps behind the blur · 240–880 progress line · 880–1150 out.
 */
export function LangSwitch({ from, to }: { from: Locale; to: Locale }) {
  const dir = to === "ar" ? "rtl" : "ltr";
  return (
    <motion.div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] grid place-items-center bg-bench/80 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: t(1.15), times: [0, 0.21, 0.77, 1], ease: "easeInOut" }}
    >
      <motion.div
        className="grid justify-items-center"
        initial={{ scale: 0.96, y: 6 }}
        animate={{ scale: [0.96, 1, 1, 1.02], y: [6, 0, 0, -4] }}
        transition={{ duration: t(1.15), times: [0, 0.25, 0.77, 1], ease }}
      >
        <motion.span
          dir={dir}
          lang={to}
          className="text-sm text-muted"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: t(0.18), duration: t(0.3), ease }}
        >
          {CAPTION[to]}
        </motion.span>

        {/* The two names share one line; the old one leaves upward, the new one arrives from below. */}
        <span className="relative mt-1 grid h-[1.6em] overflow-hidden text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.6] tracking-tight text-ink">
          <motion.span
            lang={from}
            dir={from === "ar" ? "rtl" : "ltr"}
            className="col-start-1 row-start-1 text-center"
            initial={{ y: "0%" }}
            animate={{ y: "-110%" }}
            transition={{ delay: t(0.26), duration: t(0.42), ease: [0.65, 0, 0.35, 1] }}
          >
            {NAME[from]}
          </motion.span>
          <motion.span
            lang={to}
            dir={dir}
            className="col-start-1 row-start-1 text-center"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ delay: t(0.3), duration: t(0.42), ease: [0.65, 0, 0.35, 1] }}
          >
            {NAME[to]}
          </motion.span>
        </span>

        <span className="mt-5 h-0.5 w-28 overflow-hidden rounded-full bg-line">
          <motion.span
            className="block h-full rounded-full bg-blue"
            style={{ transformOrigin: dir === "rtl" ? "right" : "left" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: t(0.24), duration: t(0.64), ease }}
          />
        </span>
      </motion.div>
    </motion.div>
  );
}
