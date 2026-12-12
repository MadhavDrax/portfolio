import { person } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { Icon } from "@/components/Icon";
import { SocialRow } from "@/components/SocialRow";
import { TypingHeadline } from "@/components/TypingHeadline";
import { ProfilePortrait } from "@/components/ProfilePortrait";
import ElectricBorder from "@/components/ElectricBorder";

type HeroProps = {
  t: Strings;
  onBrowse: () => void;
};

export function Hero({ t, onBrowse }: HeroProps) {
  return (
    <section id="home" className="section hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <TypingHeadline />
            <p className="hero-lead">{t.heroIntro1}</p>
            <p className="hero-sub">{t.heroIntro2}</p>
            <button
              type="button"
              className="btn-outline hero-browse"
              onClick={onBrowse}
            >
              <span>{t.browseProjects}</span>
              <Icon name="folder" size={20} />
            </button>
            <SocialRow size={20} gap={20} />
          </div>

          <div className="hero-visual">
            <div className="avatar-ring">
              <ElectricBorder
                color="#7df9ff"
                speed={1}
                chaos={0.5}
                spread={0.6}
                strands={3}
                thickness={1.5}
                borderRadius="50%"
              >
                <ProfilePortrait name={person.name} />
              </ElectricBorder>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
