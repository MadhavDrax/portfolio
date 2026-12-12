"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let finishTimer = 0;

    const hide = () => {
      const wait = Math.max(0, 650 - (performance.now() - start));
      finishTimer = window.setTimeout(() => setHidden(true), wait);
    };

    if (document.readyState === "complete") {
      hide();
    } else {
      window.addEventListener("load", hide, { once: true });
    }

    const fallback = window.setTimeout(() => setHidden(true), 4000);

    return () => {
      window.removeEventListener("load", hide);
      window.clearTimeout(finishTimer);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      className={`loading-screen ${hidden ? "is-hidden" : ""}`}
      aria-hidden="true"
    >
      <picture>
        <source srcSet="./assets/loading.webp" type="image/webp" />
        <img src="./assets/loading.gif" alt="" width={120} height={120} />
      </picture>
    </div>
  );
}
