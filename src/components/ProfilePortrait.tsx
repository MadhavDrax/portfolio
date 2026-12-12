"use client";

import { useEffect, useState } from "react";

export function ProfilePortrait({ name }: { name: string }) {
  const [activePortrait, setActivePortrait] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const portraits = [
    {
      src: "./assets/myimages/IMG_20250704_101450.jpg",
      alt: `${name} at his desk`,
    },
    {
      src: "./assets/myimages/IMG_20261127_221549.jpg",
      alt: `${name} at an event`,
    },
  ];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const intervalId = window.setInterval(() => {
      setActivePortrait((current) => (current + 1) % portraits.length);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [reduceMotion]);

  return (
    <div
      className="portrait-slideshow"
      role="group"
      aria-label={`Portraits of ${name}`}
    >
      {portraits.map((portrait, index) => (
        <img
          key={portrait.src}
          className={index === activePortrait ? "is-active" : ""}
          src={portrait.src}
          alt={index === activePortrait ? portrait.alt : ""}
          aria-hidden={index !== activePortrait}
          width={460}
          height={460}
          fetchPriority={index === 0 ? "high" : "auto"}
        />
      ))}
    </div>
  );
}
