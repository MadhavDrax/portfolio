import { person } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { Icon } from "./Icon";

export function Footer({ t }: { t: Strings }) {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-made">
          <span>{t.madeBy}</span>
          <Icon name="zap" size={14} />
          <span>with</span>
          <Icon name="heart" size={14} />
          <span>by</span>
          <a href="#home">{person.handle}</a>
        </p>
        <p className="footer-copy">
          © 2023 - 2026 {person.name}. {t.rights}
        </p>
      </div>
    </footer>
  );
}
