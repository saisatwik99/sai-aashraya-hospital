import { serviceAreas } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/locales";
import { hasPage, pageHref } from "@/lib/links";
import { ArrowRightIcon } from "../icons";
import { Photo } from "../photo";
import { SectionHeading } from "./section-heading";

export function Services({ t, locale }: { t: Dictionary; locale: Locale }) {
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
                <h3 className="display-m">
                  {hasPage("services", locale) ? (
                    <a className="inline-flex items-center gap-3 hover:underline" href={`${pageHref("services", locale)}#${id}`}>
                      {title}
                      <ArrowRightIcon className="size-5 shrink-0" />
                    </a>
                  ) : title}
                </h3>
                <p>{body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
