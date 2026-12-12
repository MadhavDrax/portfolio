import { community } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";

export function Community({ t }: { t: Strings }) {
  return (
    <section className="section community">
      <Reveal>
        <div className="container">
          <SectionTitle>{t.communityTitle}</SectionTitle>
        </div>

        <div className="community-track">
          {community.map((item) => (
            <article className="community-item" key={item.title}>
              <div className="community-collage">
                <div className="collage-col">
                  <img
                    src={item.images[0]}
                    alt={`${item.title} photo 1`}
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    src={item.images[1]}
                    alt={`${item.title} photo 2`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <img
                  className="collage-main"
                  src={item.images[2]}
                  alt={`${item.title} photo 3`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="community-caption">
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
                <p className="community-description">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
