import { socials } from "@/lib/data";
import { BrandIcon } from "./BrandIcon";
import { Icon } from "./Icon";

type SocialRowProps = {
  size?: number;
  gap?: number;
};

export function SocialRow({ size = 20, gap = 20 }: SocialRowProps) {
  return (
    <ul className="socials" style={{ gap }}>
      {socials.map((social) => {
        const external = social.href.startsWith("http");
        return (
          <li key={social.label}>
            <a
              className="social-link"
              href={social.href}
              aria-label={social.label}
              title={social.label}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              {social.asset ? (
                <BrandIcon
                  src={social.asset}
                  alt={social.label}
                  size={size}
                  tint="currentColor"
                />
              ) : (
                <Icon name={social.icon ?? "mail"} size={size} />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
