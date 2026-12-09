"use client";

import Image from "next/image";
import {
  AlarmClock, AppWindow, Bell, Bot, Braces, Camera, ChartColumn, Heart, Moon, RefreshCw, Rocket, Star, TicketPercent, CalendarDays, Database, Fingerprint, MessagesSquare, ShoppingBag, FileSpreadsheet, FileText, Flame, FlaskConical, KeyRound, Languages, Link2, Lock, Mail,
  MapPin, MessageCircle, QrCode, Radio, ScreenShare, Send, Share2, Sparkles, Video, type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { asset } from "@/lib/asset";
import { integrations, multiRoleApps, type IntegrationIcon } from "@/lib/capabilities";
import { projects, type Locale } from "@/lib/portfolio";
import type { SiteCopy } from "@/lib/site-copy";

const icons: Record<IntegrationIcon, LucideIcon> = {
  map: MapPin, video: Video, screen: ScreenShare, flame: Flame, bell: Bell, whatsapp: MessageCircle,
  meta: Share2, bot: Bot, database: Database, lock: Lock, key: KeyRound, qr: QrCode, sheet: FileSpreadsheet,
  braces: Braces, radio: Radio, mail: Mail, link: Link2, test: FlaskConical, send: Send, sparkles: Sparkles,
  chat: MessagesSquare, pin: Fingerprint, cart: ShoppingBag, calendar: CalendarDays, pdf: FileText, lang: Languages,
  coupon: TicketPercent, camera: Camera, star: Star, heart: Heart, moon: Moon, alarm: AlarmClock,
  update: RefreshCw, chart: ChartColumn, widget: AppWindow, rocket: Rocket,
};

const iconOf = (name: string) => projects.find((p) => p.name === name)?.icon ?? "";

type Focus = { kind: "tool" | "app"; id: string } | null;

export function Capabilities({ text, locale }: { text: SiteCopy; locale: Locale }) {
  const [roleApp, setRoleApp] = useState(multiRoleApps[0].app);
  const [hover, setHover] = useState<Focus>(null);
  const [pinned, setPinned] = useState<Focus>(null);
  const [touch, setTouch] = useState(false);
  const focus = hover ?? pinned;
  const current = multiRoleApps.find((item) => item.app === roleApp)!;

  useEffect(() => setTouch(window.matchMedia("(pointer: coarse)").matches), []);

  const appsInTools = useMemo(() => {
    const names = new Set(integrations.flatMap((tool) => tool.apps));
    return projects.filter((p) => names.has(p.name));
  }, []);

  const toolLit = (id: string, apps: string[]) =>
    !focus || (focus.kind === "tool" ? focus.id === id : apps.includes(focus.id));
  const appLit = (name: string) =>
    !focus ||
    (focus.kind === "app" ? focus.id === name : integrations.find((t) => t.id === focus.id)?.apps.includes(name));

  const toggle = (next: Focus) =>
    setPinned((was) => (was && next && was.kind === next.kind && was.id === next.id ? null : next));

  return (
    <section id="built" className="wrap scroll-mt-20 py-20 lg:py-28">
      {/* Part 1: several kinds of user inside one app */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="max-w-[34rem]">
          <h2 className="display text-[clamp(2rem,5vw,3rem)]">{text.rolesTitle}</h2>
          <p className="mt-4 text-lg leading-8 text-muted">{text.rolesText}</p>
          <div role="radiogroup" aria-label={text.rolesTitle} className="mt-8 flex flex-wrap gap-2">
            {multiRoleApps.map((item) => {
              const active = item.app === roleApp;
              return (
                <button
                  key={item.app}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setRoleApp(item.app)}
                  className={`group flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors ${
                    active ? "border-ink bg-ink text-bench" : "border-line bg-surface hover:border-ink"
                  }`}
                >
                  <Image src={asset(iconOf(item.app))} alt="" width={22} height={22} className="size-[22px] rounded-md object-cover transition-transform duration-200 group-hover:scale-110" />
                  {item.app}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-line bg-surface/70 px-4 py-10 sm:px-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={roleApp}
              className="flex w-full flex-col items-center"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 rounded-2xl border border-line bg-bench px-4 py-3 shadow-[var(--shadow)]">
                <Image src={asset(iconOf(roleApp))} alt="" width={40} height={40} className="size-10 rounded-xl object-cover" />
                <span className="text-lg font-medium">{roleApp}</span>
              </div>
              {/* connector: trunk, then a bar across the roles */}
              <motion.span
                aria-hidden
                className="block h-8 w-px origin-top bg-ink/30"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.25, delay: 0.1 }}
              />
              <div className="relative h-0 w-full" aria-hidden>
                <motion.span
                  className="absolute top-0 border-t border-ink/30"
                  style={{ insetInlineStart: `${50 / current.roles.length}%`, insetInlineEnd: `${50 / current.roles.length}%` }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                />
              </div>
              <div
                className="grid w-full gap-3"
                style={{ gridTemplateColumns: `repeat(${current.roles.length}, minmax(0, 1fr))` }}
              >
                {current.roles.map((role, i) => (
                  <motion.div
                    key={role.name.en}
                    className="relative pt-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.08, type: "spring", stiffness: 420, damping: 30 }}
                  >
                    <span aria-hidden className="absolute start-1/2 top-0 h-6 w-px bg-ink/30" />
                    <div className="h-full rounded-2xl border border-line bg-bench p-3 text-center transition-transform duration-200 hover:-translate-y-1 sm:p-4">
                      <p className="font-medium">{role.name[locale]}</p>
                      <p className="mt-1 text-sm leading-6 text-muted">{role.does[locale]}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Part 2: everything plugged in, linked to the apps that use it */}
      <div className="mt-24">
        <div className="max-w-[40rem]">
          <h3 className="display text-[clamp(1.75rem,4vw,2.5rem)]">{text.toolsTitle}</h3>
          <p className="mt-4 text-lg leading-8 text-muted">{touch ? text.toolsTextTouch : text.toolsText}</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" onPointerLeave={() => setHover(null)}>
          {appsInTools.map((app) => {
            const lit = appLit(app.name);
            const selected = focus?.kind === "app" && focus.id === app.name;
            return (
              <button
                key={app.name}
                type="button"
                aria-pressed={pinned?.kind === "app" && pinned.id === app.name}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover({ kind: "app", id: app.name })}
                onClick={() => toggle({ kind: "app", id: app.name })}
                className={`flex items-center gap-2 rounded-full border py-1 pe-3 ps-1 text-sm transition-all duration-200 ${
                  selected ? "border-blue bg-blue text-white" : lit ? "border-line bg-surface" : "border-line opacity-35"
                }`}
              >
                <Image src={asset(app.icon)} alt="" width={24} height={24} className="size-6 rounded-full object-cover" />
                {app.name}
              </button>
            );
          })}
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4" onPointerLeave={() => setHover(null)}>
          {integrations.map((tool) => {
            const Icon = icons[tool.icon];
            const lit = toolLit(tool.id, tool.apps);
            const selected = focus?.kind === "tool" && focus.id === tool.id;
            return (
              <li key={tool.id}>
                <button
                  type="button"
                  aria-pressed={pinned?.kind === "tool" && pinned.id === tool.id}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHover({ kind: "tool", id: tool.id })}
                  onClick={() => toggle({ kind: "tool", id: tool.id })}
                  className={`flex h-full w-full flex-col items-start gap-3 rounded-2xl border p-3 text-start transition-all duration-200 sm:p-4 ${
                    selected
                      ? "-translate-y-1 border-blue bg-surface shadow-[0_14px_30px_-18px_var(--blue)]"
                      : lit
                        ? "border-line bg-surface/70"
                        : "border-line opacity-30"
                  }`}
                >
                  <span className={`grid size-9 place-items-center rounded-xl transition-colors ${selected ? "bg-blue text-white" : "bg-bench"}`}>
                    <Icon size={18} aria-hidden />
                  </span>
                  <span className="text-sm font-medium leading-5 sm:text-[0.95rem]">{tool.name[locale]}</span>
                  <span className="mt-auto flex -space-x-1.5 rtl:space-x-reverse" aria-label={tool.apps.join(", ")}>
                    {tool.apps.map((name) => (
                      <Image
                        key={name}
                        src={asset(iconOf(name))}
                        alt=""
                        width={22}
                        height={22}
                        title={name}
                        className="size-[22px] rounded-full border-2 border-surface object-cover"
                      />
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
