"use client";

import { useId, type CSSProperties, type ReactNode } from "react";

type ElectricBorderStyle = CSSProperties & Record<`--${string}`, string>;

type ElectricBorderProps = {
  children: ReactNode;
  color?: string;
  speed?: number;
  chaos?: number;
  spread?: number;
  strands?: number;
  thickness?: number;
  borderRadius?: CSSProperties["borderRadius"];
};

export default function ElectricBorder({
  children,
  color = "#7df9ff",
  speed = 1,
  chaos = 0.5,
  spread = 0.6,
  strands = 3,
  thickness = 1.5,
  borderRadius = "50%",
}: ElectricBorderProps) {
  const filterId = `electric-${useId().replace(/:/g, "")}`;
  const strandCount = Math.max(1, Math.floor(strands));
  const radius =
    typeof borderRadius === "number" ? `${borderRadius}px` : borderRadius;
  const style: ElectricBorderStyle = {
    "--electric-color": color,
    "--electric-duration": `${2 / Math.max(0.1, speed)}s`,
    "--electric-radius": radius ?? "50%",
  };
  const dashPattern = `${Math.max(1, spread * 8)} ${Math.max(
    0.5,
    (1 - spread) * 5,
  )}`;

  return (
    <div className="electric-border" style={style}>
      <div className="electric-border-content">{children}</div>
      <svg
        className="electric-border-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter
            id={filterId}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={0.025 + chaos * 0.02}
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={chaos * 6}
            />
          </filter>
        </defs>
        <g filter={`url(#${filterId})`}>
          {Array.from({ length: strandCount }, (_, strand) => (
            <circle
              key={strand}
              cx="50"
              cy="50"
              r={47 - strand * 0.75}
              fill="none"
              stroke="var(--electric-color)"
              strokeWidth={thickness}
              strokeDasharray={dashPattern}
              strokeDashoffset={strand * 5}
              vectorEffect="non-scaling-stroke"
              style={{ animationDelay: `${strand * 0.16}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
