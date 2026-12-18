import { serviceAreas } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { Photo } from "../photo";
import { SectionHeading } from "./section-heading";

export function Services({ t }: { t: Dictionary }) {
  const { services } = t;
  return (
    <section id="services" className="band on-tint" aria-labelledby="services-title">
      <div className="wrap">
        <SectionHeading id="services-title" label={services.label} title={services.title} lead={services.lead} />
        <div className="care-grid">
          {serviceAreas.map(({ id, photo, focus }) => {
            const { title, body } = services.areas[id];
            return (
              <article key={id}>
                <div className="photo">
                  <Photo
                    name={photo}
                    alt={t.photoAlt[photo]}
                    focus={focus}
                    sizes="(min-width: 86rem) 39.25rem, (min-width: 48rem) 46vw, 92vw"
                  />
                  <span className="credit">{t.hero.photoCaption}</span>
                </div>
                <h3 className="display-m">{title}</h3>
                <p>{body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
