"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Download, Mail, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { profile, type Locale } from "@/lib/portfolio";
import type { SiteCopy } from "@/lib/site-copy";
import { Magnetic, PhoneFrame, Screen } from "./ui";

export const heroApps = [
  { name: "Jeebtak", screen: "/uploads/projects/jeebtak-1.png", icon: "/uploads/projects/jeebtak-icon.svg" },
  { name: "Returnly Hotel", screen: "/uploads/projects/returnly-employee.png", icon: "/uploads/projects/returnly-icon.png" },
  { name: "H1 SMS", screen: "/uploads/projects/h1-sms-1.png", icon: "/uploads/projects/h1-sms-icon.png" },
  { name: "Aklat24", screen: "/uploads/projects/aklat24-1.jpg", icon: "/uploads/projects/aklat24-icon.png" },
  { name: "Mapy", screen: "/uploads/projects/mapy-1.jpg", icon: "/uploads/projects/mapy-icon.jpg" },
];

function FlatPhone({ index, label }: { index: number; label: string }) {
  const app = heroApps[index];
  return (
    <div className="grid h-full place-items-center">
      <PhoneFrame className="h-[92%]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={app.name}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Screen src={app.screen} alt={`${app.name}: ${label}`} priority={index === 0} />
          </motion.div>
        </AnimatePresence>
      </PhoneFrame>
    </div>
  );
}

const Phone3D = dynamic(() => import("./Phone3D"), {
  ssr: false,
  loading: () => <FlatPhone index={0} label="" />,
});

function canUse3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Hero({ text, locale }: { text: SiteCopy; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const [use3D, setUse3D] = useState(false);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    // Text paints first; the 3D scene loads once the browser is idle.
    const start = () => setUse3D(canUse3D());
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(start);
    else window.setTimeout(start, 300);
  }, []);

  const go = (direction: 1 | -1) =>
    setIndex((current) => (current + direction + heroApps.length) % heroApps.length);
  const phoneLabel = `${heroApps[index].name}, ${text.heroRole}`;
  const whatsapp = `https://wa.me/${profile.phone.replace(/\D/g, "")}`;

  return (
    <section className="wrap grid min-h-[calc(100svh-4rem)] items-center gap-6 pb-10 pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-20">
      <div className="min-w-0">
        <h1 className="rise display text-[clamp(2.75rem,8vw,5.25rem)]">{text.heroName}</h1>
        <p className="rise rise-2 mt-3 text-[clamp(1.375rem,3vw,2rem)] font-light text-muted">
          {text.heroRole}
        </p>
        <p className="rise rise-2 mt-8 max-w-[34rem] text-lg leading-8">{text.heroText}</p>
        <p className="rise rise-3 mt-4 max-w-[34rem] text-base leading-7 text-muted">{text.heroProof}</p>
        <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
          <Magnetic>
            <a className="btn btn-solid" href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden />
              {text.email}
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn-line" href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden />
              {text.whatsapp}
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn-line" href={asset("/Omar_Tarboush_CV.pdf")}>
              <Download size={18} aria-hidden />
              {text.cv}
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="flex min-w-0 flex-col items-center">
        <div className="h-[min(62svh,560px)] w-full max-w-[460px] lg:h-[min(76svh,680px)]">
          {use3D ? (
            <Phone3D
              screens={heroApps.map((app) => app.screen)}
              index={index}
              label={phoneLabel}
              onSwipe={(direction) => go(locale === "ar" ? (-direction as 1 | -1) : direction)}
            />
          ) : (
            <div
              className="h-full touch-pan-y"
              data-tap
              onPointerDown={(event) => ((event.currentTarget as HTMLElement).dataset.x = String(event.clientX))}
              onPointerUp={(event) => {
                const startX = Number((event.currentTarget as HTMLElement).dataset.x ?? event.clientX);
                if (Math.abs(event.clientX - startX) > 50) go(event.clientX < startX ? 1 : -1);
              }}
            >
              <FlatPhone index={index} label={text.heroRole} />
            </div>
          )}
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-1.5" role="group" aria-label={text.appsTitle}>
          {heroApps.map((app, i) => (
            <button
              key={app.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`group flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-sm transition-colors ${
                i === index ? "border-ink bg-surface" : "border-transparent text-muted hover:bg-surface/70 hover:text-ink"
              }`}
            >
              <Image
                src={asset(app.icon)}
                alt=""
                width={22}
                height={22}
                className="size-[22px] rounded-md object-cover transition-transform duration-200 group-hover:scale-110"
              />
              <span className={i === index ? "" : "max-sm:sr-only"}>{app.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted">{touch ? text.phoneHintTouch : text.phoneHintPointer}</p>
      </div>
    </section>
  );
}
