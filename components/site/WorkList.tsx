"use client";

import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import type { Locale, PortfolioProject } from "@/lib/portfolio";
import type { SiteCopy } from "@/lib/site-copy";

function links(project: PortfolioProject, text: SiteCopy) {
  return [
    project.website && { href: project.website, label: text.website },
    project.appStore && { href: project.appStore, label: text.appStore },
    project.playStore && { href: project.playStore, label: text.playStore },
  ].filter(Boolean) as { href: string; label: string }[];
}

export function WorkList({
  id,
  title,
  intro,
  items,
  text,
  locale,
}: {
  id: string;
  title: string;
  intro: string;
  items: PortfolioProject[];
  text: SiteCopy;
  locale: Locale;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<PortfolioProject | null>(null);
  const [fine, setFine] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });

  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const preview = hover && hover.name !== open ? hover.screenshots[0] : undefined;

  return (
    <section id={id} className="wrap scroll-mt-20 py-16 lg:py-24">
      <div className="max-w-[40rem]">
        <h2 className="display text-[clamp(2rem,5vw,3rem)]">{title}</h2>
        <p className="mt-4 text-lg leading-8 text-muted">{intro}</p>
      </div>

      <ul className="mt-10 border-b border-line" onPointerLeave={() => setHover(null)}>
        {items.map((project) => {
          const isOpen = open === project.name;
          const panelId = `${id}-${project.name.replace(/\W+/g, "-")}`;
          return (
            <li key={project.name} className="border-t border-line">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : project.name)}
                onPointerEnter={() => fine && setHover(project)}
                onPointerMove={(event) => {
                  const box = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
                  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
                  x.set(event.clientX);
                  y.set(event.clientY);
                }}
                className="row-light group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-1 py-5 text-start sm:gap-6 sm:px-3"
              >
                <Image
                  src={asset(project.icon)}
                  alt=""
                  width={48}
                  height={48}
                  className="size-11 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105 sm:size-12"
                />
                <span className="min-w-0">
                  <span className="block text-xl font-medium transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    {project.name}
                  </span>
                  <span className="mt-0.5 block truncate text-muted">{project.role[locale]}</span>
                </span>
                <span className="flex items-center gap-4">
                  <span className="hidden text-sm text-muted md:block">{project.stack.slice(0, 3).join(", ")}</span>
                  <span
                    className={`grid size-9 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-ink ${
                      isOpen ? "rotate-45 bg-ink text-bench" : ""
                    }`}
                  >
                    <Plus size={16} aria-hidden />
                  </span>
                  <span className="sr-only">{isOpen ? text.close : text.open}</span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 px-1 pb-10 pt-2 sm:px-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                      <div className="max-w-[36rem]">
                        <p className="text-lg leading-8">{project.description[locale]}</p>
                        <p className="mt-5 text-sm font-medium text-muted">{text.delivered}</p>
                        <p className="mt-1 leading-7">{project.impact[locale]}</p>
                        <p className="mt-4 text-sm text-muted">{project.stack.join(", ")}</p>
                        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                          {links(project, text).map((link) => (
                            <a key={link.href} className="draw-link inline-flex items-center gap-1 text-blue" href={link.href} target="_blank" rel="noreferrer">
                              {link.label}
                              <ArrowUpRight size={14} aria-hidden className="rtl:-scale-x-100" />
                            </a>
                          ))}
                          {links(project, text).length === 0 && <span className="text-amber">{text.notPublic}</span>}
                        </div>
                      </div>
                      {project.screenshots.length > 0 && (
                        <div className={project.web ? "grid gap-3" : "grid grid-cols-3 items-start gap-3"}>
                          {project.screenshots.slice(0, project.web ? 1 : 3).map((src, i) => (
                            <a key={src} href={asset(src)} target="_blank" rel="noreferrer" aria-label={`${project.name}, ${text.screenLabel} ${i + 1}`}>
                              <Image
                                src={asset(src)}
                                alt={`${project.name}, ${text.screenLabel} ${i + 1}`}
                                width={project.web ? 1200 : 400}
                                height={project.web ? 750 : 860}
                                className="h-auto w-full rounded-2xl border border-line object-contain transition-transform duration-300 hover:-translate-y-1"
                              />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {fine && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40"
          style={{ x: sx, y: sy }}
        >
          <AnimatePresence>
            {preview && (
              <motion.div
                key={preview}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className={`absolute ${locale === "ar" ? "right-6" : "left-6"} top-6 overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)] ${
                  hover?.web ? "w-80" : "w-44"
                }`}
              >
                <Image src={asset(preview)} alt="" width={hover?.web ? 640 : 352} height={hover?.web ? 400 : 700} className="h-auto w-full" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
