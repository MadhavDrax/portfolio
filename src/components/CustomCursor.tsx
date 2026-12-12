"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const tomRef = useRef<HTMLDivElement>(null);
  const jerryRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [fighting, setFighting] = useState(false);
  const [cloudLoaded, setCloudLoaded] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!fine) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const tom = { ...target };
    const jerry = { ...target };
    let raf = 0;
    let fightTimer = 0;
    let idleTimer = 0;
    let seen = false;

    const IDLE_MS = 700;

    const scheduleIdle = () => {
      if (reduced) return;
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setCloudLoaded(true);
        setFighting(true);
      }, IDLE_MS);
    };

    const startFight = (ms: number) => {
      if (reduced) return;
      window.clearTimeout(idleTimer);
      window.clearTimeout(fightTimer);
      setCloudLoaded(true);
      setFighting(true);
      fightTimer = window.setTimeout(() => {
        setFighting(false);
        scheduleIdle();
      }, ms);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!seen) {
        seen = true;
        setActive(true);
      }
      window.clearTimeout(fightTimer);
      setFighting(false);
      scheduleIdle();
    };

    const onDown = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      startFight(780);
    };

    const onUp = () => startFight(420);
    const onWheel = () => startFight(560);

    const tick = () => {
      tom.x += (target.x - tom.x) * 0.3;
      tom.y += (target.y - tom.y) * 0.3;
      jerry.x += (tom.x - jerry.x) * 0.12;
      jerry.y += (tom.y - jerry.y) * 0.12;
      if (tomRef.current) {
        tomRef.current.style.transform = `translate3d(${tom.x}px, ${tom.y}px, 0)`;
      }
      if (jerryRef.current) {
        jerryRef.current.style.transform = `translate3d(${jerry.x}px, ${jerry.y}px, 0)`;
      }
      if (cloudRef.current) {
        cloudRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    raf = window.requestAnimationFrame(tick);
    scheduleIdle();

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(fightTimer);
      window.clearTimeout(idleTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div
      className={`cursor-root ${active ? "is-active" : ""} ${
        fighting ? "is-fighting" : ""
      }`}
      aria-hidden="true"
    >
      <div ref={tomRef} className="cursor-tom cursor-follow">
        <img
          src="./assets/icons/tom.png"
          alt=""
          width={64}
          height={64}
          draggable={false}
        />
      </div>
      <div ref={jerryRef} className="cursor-jerry cursor-follow">
        <img
          src="./assets/icons/jerry.png"
          alt=""
          width={48}
          height={48}
          draggable={false}
        />
      </div>
      <div ref={cloudRef} className="cursor-cloud">
        {cloudLoaded ? (
          <picture>
            <source srcSet="./assets/icons/fight.webp" type="image/webp" />
            <img
              src="./assets/icons/fight.gif"
              alt=""
              width={92}
              height={52}
              draggable={false}
            />
          </picture>
        ) : null}
      </div>
    </div>
  );
}
