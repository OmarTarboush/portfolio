"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { projects, type Locale, type PortfolioProject } from "@/lib/portfolio";
import type { SiteCopy } from "@/lib/site-copy";
import { PhoneFrame, Screen } from "./ui";

const storyNames = ["Returnly Hotel", "MedMeets", "H1 SMS", "Aklat24", "Mapy"];
const storyScreens: Record<string, string[]> = {
  "Returnly Hotel": [
    "/uploads/projects/returnly-employee.png",
    "/uploads/projects/returnly-login.png",
    "/uploads/projects/returnly-settings.png",
  ],
};

export const storyProjects = storyNames
  .map((name) => projects.find((project) => project.name === name))
  .filter((project): project is PortfolioProject => Boolean(project));

function screensOf(project: PortfolioProject) {
  return storyScreens[project.name] ?? project.screenshots;
}

function StoreLinks({ project, text }: { project: PortfolioProject; text: SiteCopy }) {
  if (!project.playStore && !project.appStore) {
    return <p className="mt-5 text-sm text-amber">{text.notPublic}</p>;
  }
  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
      {project.appStore && (
        <a className="draw-link text-blue" href={project.appStore} target="_blank" rel="noreferrer">
          {text.appStore}
        </a>
      )}
      {project.playStore && (
        <a className="draw-link text-blue" href={project.playStore} target="_blank" rel="noreferrer">
          {text.playStore}
        </a>
      )}
    </div>
  );
}

function PhoneContent({ project, screen, text }: { project: PortfolioProject; screen: number; text: SiteCopy }) {
  const screens = screensOf(project);
  if (screens.length === 0) {
    return (
      <div className="grid h-full place-items-center bg-[#f3f6fa] p-8 text-center">
        <div>
          <Image
            src={asset(project.icon)}
            alt=""
            width={88}
            height={88}
            className="mx-auto size-[88px] rounded-[22px] object-cover shadow-lg"
          />
          <p className="mt-5 text-lg font-medium text-[#0e1726]">{project.name}</p>
          <p className="mt-1 text-sm text-[#5b6678]">{text.notPublic}</p>
        </div>
      </div>
    );
  }
  return <Screen src={screens[screen % screens.length]} alt={`${project.name}, ${text.screenLabel} ${screen + 1}`} />;
}

export function AppStory({ text, locale }: { text: SiteCopy; locale: Locale }) {
  const [active, setActive] = useState(0);
  const [screen, setScreen] = useState(0);
  const steps = useRef<(HTMLElement | null)[]>([]);
  const project = storyProjects[active];
  const screens = screensOf(project);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
            setScreen(0);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const slide = locale === "ar" ? -40 : 40;

  return (
    <section id="apps" className="wrap scroll-mt-20 py-20 lg:py-28">
      <div className="max-w-[40rem]">
        <h2 className="display text-[clamp(2rem,5vw,3rem)]">{text.appsTitle}</h2>
        <p className="mt-4 text-lg leading-8 text-muted">{text.appsText}</p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_minmax(0,380px)] lg:gap-20">
        <ol className="min-w-0">
          {storyProjects.map((item, i) => (
            <li
              key={item.name}
              ref={(node) => {
                steps.current[i] = node;
              }}
              data-index={i}
              className="border-t border-line py-10 lg:flex lg:min-h-[68svh] lg:flex-col lg:justify-center lg:py-0"
            >
              <div
                className={`transition-opacity duration-300 ${
                  i === active ? "lg:opacity-100" : "lg:opacity-35"
                }`}
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={asset(item.icon)}
                    alt=""
                    width={52}
                    height={52}
                    className="size-[52px] rounded-[14px] object-cover"
                  />
                  <div>
                    <h3 className="text-2xl font-medium">{item.name}</h3>
                    <p className="text-muted">{item.role[locale]}</p>
                  </div>
                </div>
                <p className="mt-6 max-w-[36rem] text-lg leading-8">{item.description[locale]}</p>
                <p className="mt-5 text-sm font-medium text-muted">{text.delivered}</p>
                <p className="mt-1 max-w-[36rem] leading-7">{item.impact[locale]}</p>
                <p className="mt-4 text-sm text-muted">{item.stack.join(", ")}</p>
                <StoreLinks project={item} text={text} />
                <div className="mt-8 lg:hidden">
                  <PhoneFrame className="mx-auto h-[440px]">
                    <PhoneContent project={item} screen={0} text={text} />
                  </PhoneFrame>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-[12svh] flex h-[76svh] flex-col items-center justify-center">
            <PhoneFrame className="h-[64svh] max-h-[640px]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={`${project.name}-${screen}`}
                  className="absolute inset-0"
                  initial={{ x: slide, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -slide, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PhoneContent project={project} screen={screen} text={text} />
                </motion.div>
              </AnimatePresence>
            </PhoneFrame>
            {screens.length > 1 && (
              <div className="mt-5 flex gap-2" role="group" aria-label={project.name}>
                {screens.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`${text.screenLabel} ${i + 1}`}
                    aria-pressed={i === screen}
                    onClick={() => setScreen(i)}
                    className="grid size-8 place-items-center"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        i === screen ? "w-6 bg-ink" : "w-2 bg-muted/50 hover:bg-muted"
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
