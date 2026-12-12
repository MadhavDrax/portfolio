import type { ReactNode } from "react";

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="section-head">
      <h2 className="section-title">{children}</h2>
    </div>
  );
}
