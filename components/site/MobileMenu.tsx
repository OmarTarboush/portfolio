"use client";

import Image from "next/image";
import { BriefcaseBusiness, Download, Mail, MapPin, MessageCircle, Video } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { integrations } from "@/lib/capabilities";
import { profile, projects, type Locale } from "@/lib/portfolio";
import type { SiteCopy } from "@/lib/site-copy";

const icon = (name: string) => projects.find((p) => p.name === name)?.icon ?? "";

/** Small, true previews of what each section holds. */
export function Preview({ href }: { href: string }) {
  const [online, setOnline] = useState(false);
  useEffect(() => {
    if (href !== "#sync") return;
    const id = window.setInterval(() => setOnline((v) => !v), 1400);
    return () => window.clearInterval(id);
  }, [href]);

  const wrap = (children: ReactNode) => (
    <span aria-hidden className="flex h-10 w-[4.5rem] shrink-0 items-center justify-end">
      {children}
    </span>
  );

  switch (href) {
    case "#apps":
      return wrap(
        <span className="flex -space-x-2.5 rtl:space-x-reverse">
          {["Returnly Hotel", "H1 SMS", "Mapy"].map((name) => (
            <Image key={name} src={asset(icon(name))} alt="" width={30} height={30} className="size-[30px] rounded-[9px] border-2 border-bench object-cover" />
          ))}
        </span>,
      );
    case "#sync":
      return wrap(
        <span className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1">
          <span className={`size-2 rounded-full transition-colors duration-500 ${online ? "bg-green" : "bg-amber"}`} />
          <span className="h-px w-4 bg-line" />
          <span className={`size-2 rounded-full transition-colors duration-500 ${online ? "bg-green" : "bg-line"}`} />
        </span>,
      );
    case "#built":
      return wrap(
        <span className="flex gap-1">
          {[MapPin, Video, MessageCircle].map((Icon, i) => (
            <span key={i} className="grid size-7 place-items-center rounded-lg bg-surface">
              <Icon size={14} />
            </span>
          ))}
        </span>,
      );
    case "#work":
      return wrap(
        <span className="flex -space-x-2.5 rtl:space-x-reverse">
          {["Aklat24", "Wonder Beauties", "Ghassan Ahmad"].map((name) => (
            <Image key={name} src={asset(icon(name))} alt="" width={30} height={30} className="size-[30px] rounded-full border-2 border-bench object-cover" />
          ))}
        </span>,
      );
    case "#experience":
      return wrap(
        <span className="grid size-9 place-items-center rounded-xl bg-surface">
          <BriefcaseBusiness size={16} />
        </span>,
      );
    default:
      return wrap(
        <span className="grid size-9 place-items-center rounded-full bg-blue text-white">
          <Mail size={16} />
        </span>,
      );
  }
}

export function menuMeta(locale: Locale, workCount: number): Record<string, string> {
  return locale === "ar"
      ? {
          "#apps": "Returnly وMedMeets وغيرها",
          "#sync": "جرّب جيبتك دون إنترنت",
          "#built": `${integrations.length} خدمة ربطتها`,
          "#work": `${workCount} تطبيقات ومواقع`,
          "#experience": "الإمارات والسعودية وسوريا",
          "#contact": profile.email,
        }
      : {
          "#apps": "Returnly, MedMeets and more",
          "#sync": "Try the Jeebtak demo yourself",
          "#built": `${integrations.length} services I've integrated`,
          "#work": `${workCount} apps and sites`,
          "#experience": "UAE, Saudi Arabia and Syria",
          "#contact": profile.email,
        };
}

export function MobileMenu({
  text,
  locale,
  active,
  workCount,
  whatsapp,
  onClose,
}: {
  text: SiteCopy;
  locale: Locale;
  active: string;
  workCount: number;
  whatsapp: string;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const rtl = locale === "ar";
  const origin = rtl ? "2.25rem 0px" : "calc(100% - 2.25rem) 0px";
  const meta = menuMeta(locale, workCount);

  return (
    <motion.div
      id="mobile-menu"
      dir={rtl ? "rtl" : "ltr"}
      initial={reduced ? { opacity: 0 } : { clipPath: `circle(0px at ${origin})` }}
      animate={reduced ? { opacity: 1 } : { clipPath: `circle(150% at ${origin})` }}
      exit={reduced ? { opacity: 0 } : { clipPath: `circle(0px at ${origin})` }}
      transition={{ duration: reduced ? 0.15 : 0.5, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-bench lg:hidden"
    >
      <nav className="wrap grid grid-cols-[minmax(0,1fr)] content-start gap-1.5 pt-3" aria-label={text.menu}>
        {text.nav.map(([href, label], i) => {
          const current = active === href;
          return (
            <motion.a
              key={href}
              href={href}
              onClick={onClose}
              aria-current={current ? "location" : undefined}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.045, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors active:scale-[0.99] ${
                current ? "bg-surface shadow-[inset_0_0_0_1px_var(--line)]" : "active:bg-surface/70"
              }`}
            >
              {current && <span aria-hidden className="absolute inset-y-4 start-0 w-1 rounded-full bg-blue" />}
              <span className="min-w-0 flex-1">
                <span className={`block text-[1.375rem] font-medium leading-tight ${current ? "text-ink" : ""}`}>{label}</span>
                <span className="mt-0.5 block truncate text-sm text-muted" dir={href === "#contact" ? "ltr" : undefined} style={href === "#contact" ? { textAlign: rtl ? "right" : "left" } : undefined}>
                  {meta[href]}
                </span>
              </span>
              <Preview href={href} />
            </motion.a>
          );
        })}
      </nav>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="wrap mt-auto pt-6"
        style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      >
        <div className="rounded-3xl bg-ink p-4 text-bench">
          <p className="text-lg font-medium">{text.contactTitle}</p>
          <p className="mt-0.5 text-sm opacity-70">{text.contactText}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a href={`mailto:${profile.email}`} className="btn bg-bench text-ink">
              <Mail size={17} aria-hidden />
              {text.email}
            </a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="btn border border-bench/25">
              <MessageCircle size={17} aria-hidden />
              {text.whatsapp}
            </a>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 px-1 text-sm">
            <a href={asset("/Omar_Tarboush_CV.pdf")} className="inline-flex items-center gap-1.5 opacity-85">
              <Download size={15} aria-hidden />
              {text.cv}
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="opacity-85">
              {text.linkedin}
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
