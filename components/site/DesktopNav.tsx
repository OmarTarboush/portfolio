"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/portfolio";
import type { SiteCopy } from "@/lib/site-copy";
import { menuMeta, Preview } from "./MobileMenu";

const CARD_WIDTH = 340;
const spring = { type: "spring", stiffness: 480, damping: 38 } as const;

export function DesktopNav({
  text,
  locale,
  active,
  workCount,
}: {
  text: SiteCopy;
  locale: Locale;
  active: string;
  workCount: number;
}) {
  const reduced = useReducedMotion();
  const meta = menuMeta(locale, workCount);
  const [hover, setHover] = useState<string | null>(null);
  const [cardX, setCardX] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<Record<string, HTMLLIElement | null>>({});

  // Centre the card under the hovered link, kept inside the header.
  useLayoutEffect(() => {
    if (!hover || !wrap.current) return;
    const li = items.current[hover];
    if (!li) return;
    const box = wrap.current.getBoundingClientRect();
    const link = li.getBoundingClientRect();
    const centre = link.left - box.left + link.width / 2;
    const min = -box.left + 16;
    const max = window.innerWidth - box.left - CARD_WIDTH - 16;
    setCardX(Math.min(Math.max(centre - CARD_WIDTH / 2, min), max));
  }, [hover, locale]);

  const label = text.nav.find(([href]) => href === hover)?.[1];

  return (
    <div ref={wrap} className="relative hidden lg:block" onPointerLeave={() => setHover(null)}>
      <ul className="flex items-center gap-0.5 rounded-xl border border-line bg-surface/60 p-1">
        {text.nav.map(([href, name]) => {
          const current = active === href;
          return (
            <li
              key={href}
              ref={(node) => {
                items.current[href] = node;
              }}
            >
              <a
                href={href}
                aria-current={current ? "location" : undefined}
                onPointerEnter={(event) => event.pointerType === "mouse" && setHover(href)}
                onFocus={() => setHover(href)}
                onBlur={() => setHover(null)}
                className={`relative z-10 block rounded-lg px-3 py-1.5 text-sm transition-colors duration-200 ${
                  current ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {current && (
                  <motion.span
                    layoutId="nav-current"
                    transition={reduced ? { duration: 0 } : spring}
                    className="absolute inset-0 -z-10 rounded-lg bg-bench shadow-[0_1px_2px_rgba(14,23,38,0.12),inset_0_0_0_1px_var(--line)]"
                  >
                    <span className="absolute bottom-1 start-1/2 size-1 -translate-x-1/2 rounded-full bg-blue rtl:translate-x-1/2" />
                  </motion.span>
                )}
                {name}
              </a>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {hover && (
          <motion.a
            href={hover}
            aria-hidden
            tabIndex={-1}
            initial={{ opacity: 0, y: -6, x: cardX, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, x: cardX, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={reduced ? { duration: 0.1 } : { ...spring, opacity: { duration: 0.15 } }}
            style={{ width: CARD_WIDTH, left: 0 }}
            className="absolute top-full mt-3 flex items-center gap-4 rounded-2xl border border-line bg-bench p-4 shadow-[var(--shadow)]"
          >
            <span aria-hidden className="absolute -top-3 inset-x-0 h-3" />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={hover}
                className="flex min-w-0 flex-1 items-center gap-4"
                initial={{ opacity: 0, x: locale === "ar" ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: locale === "ar" ? 10 : -10 }}
                transition={{ duration: 0.18 }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{label}</span>
                  <span
                    className="mt-0.5 block truncate text-sm text-muted"
                    dir={hover === "#contact" ? "ltr" : undefined}
                    style={hover === "#contact" ? { textAlign: locale === "ar" ? "right" : "left" } : undefined}
                  >
                    {meta[hover]}
                  </span>
                </span>
                <Preview href={hover} />
              </motion.span>
            </AnimatePresence>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
