"use client";

import { useEffect, useRef, useState } from "react";
import type { Strings } from "@/lib/i18n";
import { Icon } from "./Icon";

type SideRailProps = {
  revealed: boolean;
  t: Strings;
};

export function SideRail({ revealed, t }: SideRailProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [forced, setForced] = useState(false);
  const shown = revealed || forced;

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.35;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className={`rail-peek ${shown ? "is-hidden" : ""}`}
        aria-label={t.playMusic}
        title={t.playMusic}
        onClick={() => {
          setForced(true);
          if (!playing) toggle();
        }}
      >
        <Icon name="play" size={24} />
      </button>

      <aside
        className={`side-rail ${shown ? "is-revealed" : ""}`}
        aria-label="Music and tarot cards"
      >
        <a
          className="rail-card"
          href="https://www.linkedin.com/in/madhav-ojha-373926212/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Tarot Card Fortune Telling"
          title="Tarot Card Fortune Telling"
        >
          <img
            src="./assets/carpet.jpg"
            alt=""
            width={86}
            height={132}
            loading="lazy"
            decoding="async"
          />
        </a>
        <button
          type="button"
          className="rail-card cassette"
          onClick={toggle}
          aria-label={playing ? t.pauseMusic : t.playMusic}
          title={playing ? t.pauseMusic : t.playMusic}
        >
          <img
            src="./assets/play_music.jpg"
            alt=""
            width={86}
            height={138}
            loading="lazy"
            decoding="async"
          />
          <span className="cassette-play" aria-hidden="true">
            {playing ? (
              <span className="equalizer">
                <span />
                <span />
                <span />
              </span>
            ) : (
              <Icon name="play" size={22} />
            )}
          </span>
        </button>
        <audio
          ref={audioRef}
          src="./assets/music/lofi-study.mp3"
          loop
          preload="none"
        />
      </aside>
    </>
  );
}
