import { skills } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { BrandIcon } from "@/components/BrandIcon";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";

export function Skills({ t }: { t: Strings }) {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal>
          <SectionTitle>{t.skillsTitle}</SectionTitle>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill" key={skill.name}>
                <div className="skill-tile">
                  <BrandIcon
                    src={skill.asset}
                    alt={skill.name}
                    size={104}
                    tint={skill.tint}
                  />
                </div>
                <span className="skill-label">{skill.name}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
