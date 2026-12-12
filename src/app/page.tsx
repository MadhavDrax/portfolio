"use client";

import { useCallback, useEffect, useState } from "react";
import { sectionIds } from "@/lib/data";
import { strings } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { NavBar } from "@/components/NavBar";
import { SideRail } from "@/components/SideRail";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Experience } from "@/sections/Experience";
import { Projects } from "@/sections/Projects";
import { Certificates } from "@/sections/Certificates";
import { Community } from "@/sections/Community";
import { Contact } from "@/sections/Contact";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [active, setActive] = useState("home");
  const [railRevealed, setRailRevealed] = useState(false);
  const t = strings[lang];

  useEffect(() => {
    let frame = 0;

    const update = () => {
      setRailRevealed(window.scrollY > 650);
      let current = "home";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 170) {
          current = id;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const onNavigate = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const onBrowse = useCallback(() => {
    onNavigate("projects");
  }, [onNavigate]);

  const toggleLang = useCallback(() => {
    setLang((value) => (value === "en" ? "vi" : "en"));
  }, []);

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <NavBar
        t={t}
        lang={lang}
        active={active}
        onNavigate={onNavigate}
        onToggleLang={toggleLang}
      />
      <SideRail t={t} revealed={railRevealed} />

      <main>
        <Hero t={t} onBrowse={onBrowse} />
        <About t={t} />
        <Skills t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Certificates t={t} />
        <Community t={t} />
        <Contact t={t} />
      </main>

      <Footer t={t} />
    </>
  );
}
