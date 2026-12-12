import type { CSSProperties } from "react";

type BrandIconProps = {
  src: string;
  alt: string;
  size: number;
  tint?: string;
  gradient?: string;
  className?: string;
};

export function BrandIcon({
  src,
  alt,
  size,
  tint,
  gradient,
  className,
}: BrandIconProps) {
  if (!tint && !gradient) {
    return (
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={className}
        style={{
          display: "block",
          objectFit: "contain",
          flexShrink: 0,
        }}
      />
    );
  }

  const mask: CSSProperties = {
    maskImage: `url("${src}")`,
    WebkitMaskImage: `url("${src}")`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  };

  return (
    <span
      role="img"
      aria-label={alt}
      className={className}
      style={{
        display: "inline-block",
        width: size,
        height: size,
        flexShrink: 0,
        backgroundColor: gradient ? "transparent" : tint,
        backgroundImage: gradient ?? "none",
        ...mask,
      }}
    />
  );
}
