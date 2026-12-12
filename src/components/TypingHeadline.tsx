"use client";

import { useEffect, useState } from "react";
import { heroRoles } from "@/lib/data";

type TypingState = {
  index: number;
  chars: number;
  deleting: boolean;
  hold: number;
};

export function TypingHeadline() {
  const [reduced, setReduced] = useState(false);
  const [cursorOn, setCursorOn] = useState(true);
  const [typing, setTyping] = useState<TypingState>({
    index: 0,
    chars: 0,
    deleting: false,
    hold: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const blink = window.setInterval(() => setCursorOn((v) => !v), 500);
    return () => window.clearInterval(blink);
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setTyping((prev) => {
        const word = heroRoles[prev.index].label;
        if (!prev.deleting) {
          if (prev.chars < word.length) {
            return { ...prev, chars: prev.chars + 1 };
          }
          if (prev.hold < 13) {
            return { ...prev, hold: prev.hold + 1 };
          }
          return { ...prev, hold: 0, deleting: true };
        }
        if (prev.chars > 0) {
          return { ...prev, chars: prev.chars - 1 };
        }
        return {
          index: (prev.index + 1) % heroRoles.length,
          chars: 0,
          deleting: false,
          hold: 0,
        };
      });
    }, 75);
    return () => window.clearInterval(id);
  }, [reduced]);

  const role = reduced ? heroRoles[1] : heroRoles[typing.index];
  const typed = reduced
    ? role.label
    : role.label.slice(0, typing.chars);
  const showCaret = reduced ? true : cursorOn;

  return (
    <h1 className="hero-title">
      <span className="hero-plain">I am a </span>
      <span style={{ color: role.color }}>{typed}</span>
      <span className={`hero-caret ${showCaret ? "" : "is-off"}`}>_</span>
      <br />
      <span className="hero-plain">Developer.</span>
    </h1>
  );
}
