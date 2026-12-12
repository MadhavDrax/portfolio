"use client";

import type { CSSProperties, PointerEvent } from "react";

export type DriftWallItem = {
  image: string;
  title: string;
  href?: string;
};

type DriftWallStyle = CSSProperties & Record<`--${string}`, string>;

type DriftWallProps = {
  items: DriftWallItem[];
  columns?: number;
  tileWidth?: number;
  tileHeight?: number;
  gap?: number;
  tilt?: number;
  turn?: number;
  perspective?: number;
  depth?: number;
  speed?: number;
  direction?: "up" | "down";
  variance?: number;
  parallax?: number;
  lift?: number;
  fade?: number;
  dim?: number;
  overlayColor?: string;
  radius?: number;
  roll?: number;
  pauseOnHover?: boolean;
  grayscale?: boolean;
  height?: number;
  selectedIndex?: number;
  onSelect?: (index: number) => void;
};

export default function DriftWall({
  items,
  columns = 5,
  tileWidth = 200,
  tileHeight = 132,
  gap = 18,
  tilt = 16,
  turn = -14,
  perspective = 1200,
  depth = 120,
  speed = 42,
  direction = "up",
  variance = 0.45,
  parallax = 0.6,
  lift = 64,
  fade = 0.6,
  dim = 0.55,
  overlayColor = "#060010",
  radius = 14,
  roll = 0,
  pauseOnHover = false,
  grayscale = false,
  height = 400,
  selectedIndex,
  onSelect,
}: DriftWallProps) {
  if (items.length === 0) return null;

  const columnCount = Math.max(1, Math.floor(columns));
  const rowsPerCycle = Math.max(
    3,
    Math.ceil(height / (tileHeight + gap)) + 1,
  );
  const cycleDistance = rowsPerCycle * (tileHeight + gap);
  const style: DriftWallStyle = {
    "--wall-height": `${height}px`,
    "--wall-width": `${columnCount * tileWidth + (columnCount - 1) * gap}px`,
    "--wall-tile-width": `${tileWidth}px`,
    "--wall-tile-height": `${tileHeight}px`,
    "--wall-tile-offset": `${-tileHeight}px`,
    "--wall-gap": `${gap}px`,
    "--wall-cycle-distance": `${cycleDistance}px`,
    "--wall-cycle-offset": `${-cycleDistance}px`,
    "--wall-perspective": `${perspective}px`,
    "--wall-depth": `${depth}px`,
    "--wall-tilt": `${tilt}deg`,
    "--wall-turn": `${turn}deg`,
    "--wall-roll": `${roll}deg`,
    "--wall-parallax": `${parallax}`,
    "--wall-lift": `${lift}px`,
    "--wall-fade": `${Math.max(0, Math.min(0.3, fade * 0.25)) * 100}%`,
    "--wall-dim": `${Math.max(0, Math.min(1, dim))}`,
    "--wall-overlay": overlayColor,
    "--wall-radius": `${radius}px`,
    "--wall-grayscale": grayscale ? "1" : "0",
    "--wall-pointer-x": "0px",
    "--wall-pointer-y": "0px",
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty(
      "--wall-pointer-x",
      `${x * parallax * 24}px`,
    );
    event.currentTarget.style.setProperty(
      "--wall-pointer-y",
      `${y * parallax * 24}px`,
    );
  };

  const resetPointer = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--wall-pointer-x", "0px");
    event.currentTarget.style.setProperty("--wall-pointer-y", "0px");
  };

  return (
    <div
      className={`drift-wall ${direction === "down" ? "is-down" : ""}`}
      style={style}
      data-pause-on-hover={pauseOnHover}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
      role="group"
      aria-label="Project screenshots"
    >
      <div className="drift-wall-plane">
        {Array.from({ length: columnCount }, (_, column) => {
          const center = (columnCount - 1) / 2;
          const speedFactor =
            1 + ((column % 3) - 1) * Math.max(0, variance) * 0.2;
          const duration = Math.max(4, speed * speedFactor);
          const columnStyle: DriftWallStyle = {
            "--wall-duration": `${duration}s`,
            "--wall-delay": `${-(speed * column) / columnCount}s`,
            "--wall-column-depth": `${((column - center) / columnCount) * depth}px`,
            "--wall-column-turn": `${(column - center) * 1.5}deg`,
          };
          const cycle = Array.from({ length: rowsPerCycle }, (_, row) => {
            const itemIndex = (row + column) % items.length;
            return { item: items[itemIndex], itemIndex };
          });

          return (
            <div
              className="drift-wall-column"
              key={column}
              style={columnStyle}
            >
              <div className="drift-wall-track">
                {[0, 1, 2].map((repeat) => (
                  <div className="drift-wall-cycle" key={repeat}>
                    {cycle.map(({ item, itemIndex }, row) => {
                      const className = `drift-wall-tile ${
                        selectedIndex === itemIndex ? "is-selected" : ""
                      }`;
                      const tileImage = (
                        <img
                          src={item.image}
                          alt={onSelect || item.href ? "" : item.title}
                          loading="lazy"
                          decoding="async"
                        />
                      );

                      if (onSelect) {
                        return (
                          <button
                            type="button"
                            className={className}
                            key={`${repeat}-${row}`}
                            aria-label={`View ${item.title}`}
                            aria-pressed={selectedIndex === itemIndex}
                            onClick={() => onSelect(itemIndex)}
                          >
                            {tileImage}
                          </button>
                        );
                      }

                      if (item.href) {
                        return (
                          <a
                            className={className}
                            key={`${repeat}-${row}`}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.title}
                          >
                            {tileImage}
                          </a>
                        );
                      }

                      return (
                        <div
                          className={className}
                          key={`${repeat}-${row}`}
                        >
                          {tileImage}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
