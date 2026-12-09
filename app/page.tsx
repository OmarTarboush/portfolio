"use client";

import { Download, Mail, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { AppStory } from "@/components/site/AppStory";
import { Hero } from "@/components/site/Hero";
import { Capabilities } from "@/components/site/Capabilities";
import { SyncSimulator } from "@/components/site/SyncSimulator";
import { Magnetic, TapCursor } from "@/components/site/ui";
import { WorkList } from "@/components/site/WorkList";
import { asset } from "@/lib/asset";
import { experience, profile, projects, skillGroups, type Locale, type PortfolioProject } from "@/lib/portfolio";
import { siteCopy } from "@/lib/site-copy";

const personalNames = ["Jeebtak", "Farahna", "Zakio"];

function withoutPrefix(project: PortfolioProject): PortfolioProject {
  const strip = (value: string) => value.split(" · ").pop() ?? value;
  return { ...project, role: { en: strip(project.role.en), ar: strip(project.role.ar) } };
}

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [wipe, setWipe] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const text = siteCopy[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const comma = locale === "ar" ? "، " : ", ";
  const whatsapp = `https://wa.me/${profile.phone.replace(/\D/g, "")}`;

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
    setPastHero(y > window.innerHeight * 0.8);
  });

  const work = useMemo(() => projects.filter((p) => !p.hidden && !personalNames.includes(p.name)), []);
  const personal = useMemo(
    () =>
      personalNames
        .map((name) => projects.find((p) => p.name === name))
        .filter((p): p is PortfolioProject => Boolean(p))
        .map(withoutPrefix),
    [],
  );

  useEffect(() => {
    const savedLocale = localStorage.getItem("locale");
    const savedTheme = localStorage.getItem("theme");
    if (savedLocale === "ar" || savedLocale === "en") setLocale(savedLocale);
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    localStorage.setItem("locale", locale);
  }, [dir, locale]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("light", theme === "light");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const switchLanguage = () => {
    const next: Locale = locale === "en" ? "ar" : "en";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLocale(next);
      return;
    }
    setWipe((n) => n + 1);
    // Swap while the wipe covers the page.
    window.setTimeout(() => setLocale(next), 280);
    window.setTimeout(() => setWipe(0), 600);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[95] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bench"
      >
        {text.skip}
      </a>
      {wipe > 0 && <div key={wipe} aria-hidden className="lang-wipe" />}
      <TapCursor />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          menuOpen ? "bg-bench shadow-[0_1px_0_var(--line)]" : scrolled ? "bg-bench/85 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : ""
        }`}
      >
        <nav dir={dir} className="wrap flex h-16 items-center justify-between gap-3">
          <a href="#main" className="text-base font-medium">
            {text.heroName}
          </a>
          <div className="hidden items-center gap-1 lg:flex">
            {text.nav.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label={theme === "light" ? text.themeDark : text.themeLight}
            >
              {theme === "light" ? <Moon size={18} aria-hidden /> : <Sun size={18} aria-hidden />}
            </button>
            <button type="button" className="icon-btn" onClick={switchLanguage} lang={locale === "en" ? "ar" : "en"}>
              {text.langLabel}
            </button>
            <span className="max-sm:hidden">
              <Magnetic strength={0.2}>
                <a className="btn btn-solid !min-h-10 !px-3 text-sm" href={asset("/Omar_Tarboush_CV.pdf")}>
                  <Download size={16} aria-hidden />
                  CV
                </a>
              </Magnetic>
            </span>
            <button
              type="button"
              className="icon-btn lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={text.menu}
            >
              {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              dir={dir}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-bench lg:hidden"
            >
              <nav className="wrap grid flex-1 content-start pt-4" aria-label={text.menu}>
                {text.nav.map(([href, label], i) => (
                  <motion.a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: dir === "rtl" ? -16 : 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-center justify-between border-b border-line py-4 text-2xl font-medium"
                  >
                    {label}
                    <span aria-hidden className="text-muted transition-transform duration-200 group-active:translate-x-1 rtl:-scale-x-100">
                      →
                    </span>
                  </motion.a>
                ))}
              </nav>
              <div
                className="wrap grid grid-cols-2 gap-2 pt-6"
                style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
              >
                <a href={`mailto:${profile.email}`} className="btn btn-solid">
                  <Mail size={17} aria-hidden />
                  {text.email}
                </a>
                <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-line">
                  <MessageCircle size={17} aria-hidden />
                  {text.whatsapp}
                </a>
                <a href={asset("/Omar_Tarboush_CV.pdf")} className="btn btn-line col-span-2">
                  <Download size={17} aria-hidden />
                  {text.cv}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main" dir={dir} className="pb-20 lg:pb-0">
        <Hero text={text} locale={locale} />
        <AppStory text={text} locale={locale} />
        <SyncSimulator text={text} locale={locale} />
        <Capabilities text={text} locale={locale} />
        <WorkList id="work" title={text.workTitle} intro={text.workText} items={work} text={text} locale={locale} />
        <WorkList
          id="personal"
          title={text.personalTitle}
          intro={text.personalText}
          items={personal}
          text={text}
          locale={locale}
        />

        <section id="experience" className="wrap scroll-mt-20 py-16 lg:py-24">
          <h2 className="display text-[clamp(2rem,5vw,3rem)]">{text.experienceTitle}</h2>
          <ol className="mt-10 border-b border-line">
            {experience.map((job) => (
              <li
                key={job.company + job.period}
                className="grid gap-3 border-t border-line py-8 md:grid-cols-[13rem_1fr] md:gap-10"
              >
                <p className="text-muted">
                  <span dir="ltr">{job.period}</span>
                </p>
                <div>
                  <h3 className="text-xl font-medium">{job.company}</h3>
                  <p className="text-muted">
                    {job.role[locale]}{comma}{job.location[locale]}
                  </p>
                  <ul className="mt-4 grid max-w-[44rem] gap-2">
                    {job.points.map((point) => (
                      <li key={point.en} className="flex gap-3 leading-7">
                        <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-blue" />
                        {point[locale]}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="mt-16 text-2xl font-medium">{text.skillsTitle}</h3>
          <dl className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title.en}>
                <dt className="font-medium">{group.title[locale]}</dt>
                <dd className="mt-1 leading-7 text-muted">{group.items.join(comma)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-muted">{text.education}</p>
        </section>

        <section id="contact" className="scroll-mt-20 bg-ink py-24 text-bench lg:py-32">
          <div className="wrap">
            <h2 className="display text-[clamp(3rem,10vw,7rem)]">{text.contactTitle}</h2>
            <p className="mt-4 max-w-[34rem] text-xl leading-8 opacity-75">{text.contactText}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <a href={`mailto:${profile.email}`} className="btn bg-bench text-ink hover:bg-blue hover:text-white">
                  <Mail size={18} aria-hidden />
                  {profile.email}
                </a>
              </Magnetic>
              <Magnetic>
                <a href={whatsapp} target="_blank" rel="noreferrer" className="btn border border-bench/25 hover:border-bench">
                  <MessageCircle size={18} aria-hidden />
                  <span dir="ltr">{profile.phone}</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn border border-bench/25 hover:border-bench"
                >
                  {text.linkedin}
                </a>
              </Magnetic>
              <Magnetic>
                <a href={asset("/Omar_Tarboush_CV.pdf")} className="btn border border-bench/25 hover:border-bench">
                  <Download size={18} aria-hidden />
                  {text.cv}
                </a>
              </Magnetic>
            </div>
            <p className="mt-16 text-sm opacity-60">
              {text.heroName}{comma}{text.location}
            </p>
          </div>
        </section>
      </main>

      {/* Phone: contact stays one tap away once the hero has scrolled off */}
      <AnimatePresence>
        {pastHero && !menuOpen && (
          <motion.div
            dir={dir}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-bench/90 px-3 pt-2 backdrop-blur-xl lg:hidden"
            style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
          >
            <a href={`mailto:${profile.email}`} className="btn btn-solid !min-h-11">
              <Mail size={17} aria-hidden />
              {text.email}
            </a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-line !min-h-11">
              <MessageCircle size={17} aria-hidden />
              {text.whatsapp}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
