"use client";

import { useEffect, useRef, useState } from "react";
import { cvUrl, navItems, person } from "@/lib/data";
import type { Lang, Strings } from "@/lib/i18n";
import { Icon } from "./Icon";

type NavBarProps = {
  t: Strings;
  lang: Lang;
  active: string;
  onNavigate: (id: string) => void;
  onToggleLang: () => void;
};

function IndiaFlag() {
  return (
    <svg viewBox="0 0 30 20" width={30} height={20} aria-hidden="true">
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#ff9933" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.55" fill="none" stroke="#000080" strokeWidth="0.55" />
      <path
        d="M15 7.65v4.7m-2.35-2.35h4.7m-4.01-1.66 3.32 3.32m0-3.32-3.32 3.32"
        fill="none"
        stroke="#000080"
        strokeWidth="0.45"
      />
    </svg>
  );
}

function VietnamFlag() {
  return (
    <svg viewBox="0 0 30 20" width={30} height={20} aria-hidden="true">
      <rect width="30" height="20" fill="#da251d" />
      <path
        fill="#ffff00"
        d="M15 5.3l1.38 3.16 3.42.29-2.59 2.23.78 3.34L15 12.55l-2.99 1.77.78-3.34-2.59-2.23 3.42-.29z"
      />
    </svg>
  );
}

export function NavBar({
  t,
  lang,
  active,
  onNavigate,
  onToggleLang,
}: NavBarProps) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const magnets = Array.from(
      nav.querySelectorAll<HTMLElement>(".nav-magnet"),
    );
    const RADIUS = 110;
    const STRENGTH = 0.4;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const update = () => {
      frame = 0;
      for (const el of magnets) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = pointerX - cx;
        const dy = pointerY - cy;
        const distance = Math.hypot(dx, dy);
        if (distance < RADIUS) {
          const force = (1 - distance / RADIUS) * STRENGTH;
          el.style.transform = `translate3d(${(dx * force).toFixed(
            1,
          )}px, ${(dy * force).toFixed(1)}px, 0)`;
        } else if (el.style.transform) {
          el.style.transform = "";
        }
      }
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const onLeave = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      for (const el of magnets) el.style.transform = "";
    };

    nav.addEventListener("pointermove", onMove);
    nav.addEventListener("pointerleave", onLeave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      nav.removeEventListener("pointermove", onMove);
      nav.removeEventListener("pointerleave", onLeave);
      for (const el of magnets) el.style.transform = "";
    };
  }, []);

  return (
    <>
      <header className="nav" ref={navRef}>
        <a
          className="nav-brand nav-magnet"
          href="#home"
          aria-label={`${person.name} home`}
          onClick={(event) => {
            event.preventDefault();
            onNavigate("home");
          }}
        >
          <span className="nav-avatar-wrap">
            <span className="nav-chevron is-left">
              <Icon name="chevron-right" size={15} />
            </span>
            <img
              className="nav-avatar"
              src="./assets/myimages/IMG_20250704_101450.jpg"
              alt=""
              width={46}
              height={46}
            />
            <span className="nav-chevron">
              <Icon name="chevron-right" size={15} />
            </span>
          </span>
          <span className="nav-handle">{person.handle}</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={`nav-link nav-magnet ${
                active === item.id ? "is-active" : ""
              }`}
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.id);
              }}
            >
              {t[item.key]}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="nav-cv nav-magnet"
            href={cvUrl}
            download="MadhavCVFlutterMain.pdf"
          >
            <Icon name="download" size={16} />
            <span>{t.downloadCv}</span>
          </a>
          <button
            className="nav-flag nav-magnet"
            type="button"
            onClick={onToggleLang}
            aria-label={t.switchLanguage}
            title={t.switchLanguage}
          >
            {lang === "vi" ? <VietnamFlag /> : <IndiaFlag />}
          </button>
          <button
            className="nav-menu-btn"
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Icon name="menu" size={22} />
          </button>
        </div>
      </header>

      {open ? (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          <button
            className="mobile-menu-backdrop"
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="mobile-menu-panel">
            <button
              className="mobile-close"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <Icon name="x" size={20} />
            </button>
            {navItems.map((item) => (
              <a
                key={item.id}
                className={`mobile-link ${
                  active === item.id ? "is-active" : ""
                }`}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  setOpen(false);
                  onNavigate(item.id);
                }}
              >
                {t[item.key]}
              </a>
            ))}
            <button
              className="mobile-lang"
              type="button"
              onClick={() => {
                onToggleLang();
                setOpen(false);
              }}
            >
              {lang === "vi" ? <VietnamFlag /> : <IndiaFlag />}
              <span>{lang === "vi" ? "Tiếng Việt" : "English"}</span>
            </button>
            <a
              className="mobile-cv"
              href={cvUrl}
              download="MadhavCVFlutterMain.pdf"
            >
              <Icon name="download" size={16} />
              <span>{t.downloadCv}</span>
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
