"use client";

import { Database, Inbox, RefreshCw, Server, Smartphone, Wifi, WifiOff } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/portfolio";
import type { SiteCopy } from "@/lib/site-copy";
import { Magnetic, PhoneFrame } from "./ui";

type Sale = { id: number; amount: number };

const amounts = [25, 12.5, 40, 8, 64, 17.5, 30, 9.5];
const icons = [Smartphone, Inbox, RefreshCw, Server, Database];
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function SyncSimulator({ text, locale }: { text: SiteCopy; locale: Locale }) {
  const reduced = useReducedMotion();
  const [online, setOnline] = useState(true);
  const [sales, setSales] = useState<Sale[]>([]);
  const [queue, setQueue] = useState<number[]>([]);
  const [inflight, setInflight] = useState<number | null>(null);
  const [synced, setSynced] = useState<number[]>([]);
  const [stage, setStage] = useState(-1);
  const nextId = useRef(1);
  const step = reduced ? 60 : 430;

  // Take the oldest queued sale when the network is up and nothing is on the wire.
  useEffect(() => {
    if (!online || inflight !== null || queue.length === 0) return;
    setInflight(queue[0]);
    setQueue((q) => q.slice(1));
  }, [online, inflight, queue]);

  // Walk the in-flight sale from the phone to PostgreSQL, one node at a time.
  useEffect(() => {
    if (inflight === null) return;
    const timers = [1, 2, 3, 4].map((s, i) => window.setTimeout(() => setStage(s), step * (i + 1)));
    timers.push(
      window.setTimeout(() => {
        setSynced((list) => [...list, inflight]);
        setStage(-1);
        setInflight(null);
      }, step * 5),
    );
    return () => timers.forEach(window.clearTimeout);
  }, [inflight, step]);

  const recordSale = () => {
    const id = nextId.current++;
    setSales((list) => [{ id, amount: amounts[(id - 1) % amounts.length] }, ...list].slice(0, 6));
    setQueue((q) => [...q, id]);
    setStage(0);
    if (!online) window.setTimeout(() => setStage((s) => (s === 0 ? 1 : s)), step);
  };

  const balance = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const waiting = queue.length + (inflight !== null ? 1 : 0);
  const outboxHeld = !online && queue.length > 0;
  const activeStep = stage <= 0 ? (outboxHeld ? 1 : stage) : Math.min(stage, 3);
  const statusOf = (id: number) =>
    synced.includes(id) ? "synced" : id === inflight ? "sending" : "queued";

  return (
    <section id="sync" className="scroll-mt-20 border-y border-line bg-surface/60 py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_auto_minmax(0,15rem)] lg:items-start lg:gap-14">
        <div className="max-w-[34rem]">
          <h2 className="display text-[clamp(2rem,5vw,3rem)]">{text.syncTitle}</h2>
          <p className="mt-4 text-lg leading-8 text-muted">{text.syncText}</p>
          <ol className="mt-8 grid gap-4">
            {text.syncSteps.map((line, i) => (
              <li
                key={line}
                className={`flex gap-4 transition-colors duration-300 ${activeStep === i ? "text-ink" : "text-muted"}`}
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full border text-sm transition-colors duration-300 ${
                    activeStep === i
                      ? i === 1 && outboxHeld
                        ? "border-amber bg-amber text-white"
                        : "border-green bg-green text-white"
                      : "border-line"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="leading-7">{line}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">{text.syncFacts.join(". ")}.</p>
          <a className="draw-link mt-3 inline-block font-medium text-blue" href="https://jeebtak.com/" target="_blank" rel="noreferrer">
            {text.visit}
          </a>
        </div>

        {/* The phone the visitor uses */}
        <div className="flex flex-col items-center gap-5">
          <button
            type="button"
            role="switch"
            aria-checked={online}
            onClick={() => setOnline((value) => !value)}
            className="flex items-center gap-3 rounded-full border border-line bg-surface px-2 py-1.5 pe-4 transition-colors hover:border-ink"
          >
            <span
              className={`relative flex h-7 w-12 items-center rounded-full p-1 transition-colors duration-300 ${
                online ? "bg-green" : "bg-amber"
              }`}
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className={`size-5 rounded-full bg-white shadow ${online ? "ms-auto" : ""}`}
              />
            </span>
            {online ? <Wifi size={18} aria-hidden /> : <WifiOff size={18} aria-hidden />}
            <span className="text-sm">
              {text.internet}: <b className="font-medium">{online ? text.on : text.off}</b>
            </span>
          </button>

          <PhoneFrame className="h-[520px]">
            <div dir={locale === "ar" ? "rtl" : "ltr"} className="flex h-full flex-col bg-[#f3f6fa] px-4 pb-4 pt-12 text-[#0e1726]">
              <div className="flex items-center justify-between text-xs text-[#5b6678]">
                <span className="font-medium text-[#0e1726]">{locale === "ar" ? "جيبتك" : "Jeebtak"}</span>
                {online ? <Wifi size={14} aria-hidden /> : <WifiOff size={14} className="text-[#c98410]" aria-hidden />}
              </div>
              <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-xs text-[#5b6678]">{text.balance}</p>
                <motion.p
                  key={balance}
                  initial={reduced || balance === 0 ? false : { y: 6, opacity: 0.4 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="mt-1 text-3xl font-medium tabular-nums"
                  dir="ltr"
                >
                  {money(balance)}
                </motion.p>
                <p
                  className={`mt-2 text-xs ${waiting > 0 ? "text-[#c98410]" : "text-[#16865c]"}`}
                  aria-live="polite"
                >
                  {waiting > 0 ? text.waiting(waiting) : text.allSynced}
                </p>
              </div>
              <Magnetic strength={0.12}>
                <button
                  type="button"
                  onClick={recordSale}
                  data-tap
                  className="mt-4 w-full rounded-xl bg-[#0b63ce] py-3 text-sm font-medium text-white transition-transform active:scale-[0.97]"
                >
                  {text.recordSale}
                </button>
              </Magnetic>
              <ul className="mt-4 grid gap-2 overflow-hidden">
                <AnimatePresence initial={false}>
                  {sales.map((sale) => {
                    const status = statusOf(sale.id);
                    return (
                      <motion.li
                        key={sale.id}
                        layout
                        initial={reduced ? false : { opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-sm"
                      >
                        <span dir="ltr" className="tabular-nums">{money(sale.amount)}</span>
                        <span className="flex items-center gap-1.5 text-xs">
                          <span
                            className={`size-2 rounded-full ${
                              status === "synced" ? "bg-[#16865c]" : status === "sending" ? "animate-pulse bg-[#0b63ce]" : "bg-[#c98410]"
                            }`}
                          />
                          {status === "synced" ? text.syncedOne : status === "sending" ? text.sending : text.queued}
                        </span>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            </div>
          </PhoneFrame>
        </div>

        {/* Where the sale goes */}
        <ol className="relative grid gap-3" aria-label={text.pipelineLabel}>
          {text.nodes.map((label, i) => {
            const Icon = icons[i];
            const here = stage === i || (i === 1 && outboxHeld && stage <= 1);
            const amber = i === 1 && outboxHeld;
            const broken = i === 2 && !online;
            return (
              <li key={label} className="relative">
                {i > 0 && (
                  <span
                    aria-hidden
                    className={`absolute -top-3 start-[1.375rem] h-3 border-s-2 ${
                      broken ? "border-dashed border-amber" : "border-line"
                    }`}
                  />
                )}
                <div
                  className={`flex items-center gap-3 rounded-xl border bg-surface px-3 py-2.5 transition-all duration-300 ${
                    here ? (amber ? "border-amber shadow-[0_0_0_4px_color-mix(in_srgb,var(--amber)_18%,transparent)]" : "border-green shadow-[0_0_0_4px_color-mix(in_srgb,var(--green)_18%,transparent)]") : "border-line"
                  }`}
                >
                  <span className="relative grid size-8 shrink-0 place-items-center rounded-lg bg-bench">
                    <Icon size={17} aria-hidden />
                    {here && !amber && (
                      <motion.span
                        layoutId="packet"
                        className="absolute -end-1 -top-1 size-3 rounded-full bg-green ring-4 ring-green/25"
                        transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{label}</span>
                    <span className="block text-xs text-muted">{text.nodeTech[i]}</span>
                  </span>
                  {i === 1 && queue.length > 0 && (
                    <span className="ms-auto rounded-full bg-amber px-2 text-xs font-medium leading-5 text-white">
                      {queue.length}
                    </span>
                  )}
                  {i === 4 && (
                    <span className="ms-auto text-sm font-medium tabular-nums text-green" aria-label={`${text.onServer}: ${synced.length}`}>
                      {synced.length}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
