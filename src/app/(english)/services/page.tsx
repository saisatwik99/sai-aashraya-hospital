import { Kolam } from "@/components/icons";
import { PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { Emergency } from "@/components/sections/emergency";
import { row } from "@/components/styles";
import { serviceAreas } from "@/config/site";
import { services } from "@/content/services";
import { getDictionary } from "@/i18n/get-dictionary";
import { defaultLocale } from "@/i18n/locales";
import { sectionHref } from "@/lib/links";

export const metadata = services.meta;

export default function ServicesPage() {
  const t = getDictionary(defaultLocale);
  return (
    <PageShell locale={defaultLocale} t={t} current="services">
      <div className="wrap split items-center py-16 lg:py-24">
        <div>
          <p className="label">{t.nav.services}</p>
          <h1 className="display-xl mt-4">{services.title}</h1>
        </div>
        <div className="max-w-[32rem]">
          <p className="lead">{t.services.lead}</p>
          <p className="muted mt-5">{services.status}</p>
          <nav className="small mt-6 flex flex-wrap gap-x-6 gap-y-3" aria-label="Areas of care">
            {serviceAreas.map(({ id }) => (
              <a key={id} className="link" href={`#${id}`}>{t.services.areas[id].title}</a>
            ))}
          </nav>
        </div>
      </div>

      {serviceAreas.map(({ id, photo, focus }, index) => (
        <section key={id} id={id} className={index === 0 ? "on-tint" : undefined} aria-labelledby={`${id}-title`}>
          <div className="wrap split items-center py-14 lg:py-24">
            <div className={index === 0 ? "lg:order-last" : undefined}>
              <h2 className="display-l" id={`${id}-title`}>{t.services.areas[id].title}</h2>
              <p className="lead muted mt-5">{t.services.areas[id].body}</p>
              <h3 className="label mt-9 mb-4">Planned facilities</h3>
              <ul>
                {services.areas[id].map((item) => <li className={row} key={item}>{item}</li>)}
              </ul>
            </div>
            <figure>
              <Photo
                name={photo}
                alt={t.photoAlt[photo]}
                sizes="(min-width: 60rem) 45vw, 100vw"
                className="aspect-square w-full rounded-sm object-cover"
                focus={focus}
                priority={index === 0}
              />
              <figcaption className="small muted mt-3">{t.hero.photoCaption}</figcaption>
            </figure>
          </div>
        </section>
      ))}

      <section className="wrap pb-14 lg:pb-24" aria-labelledby="diagnostics-title">
        <div className="split border-t border-line pt-10">
          <h2 className="display-m" id="diagnostics-title">{services.diagnostics.title}</h2>
          <p className="muted">{services.diagnostics.body}</p>
        </div>
      </section>

      <section className="on-espresso band" aria-labelledby="family-title">
        <div className="wrap split">
          <div>
            <Kolam />
            <h2 className="display-l mt-5" id="family-title">{services.family.title}</h2>
          </div>
          <div>
            <p className="display-m text-sand">{services.family.quote}</p>
            <p className="mt-6 text-white/85">{services.family.body}</p>
          </div>
        </div>
      </section>

      <section className="wrap split pt-16 lg:pt-28" aria-labelledby="eligibility-title">
        <h2 className="display-l" id="eligibility-title">{t.updates.eligibilityLabel}</h2>
        <div>
          <p>{t.updates.eligibility}</p>
          <p className="muted mt-4">{t.appointments.notice}</p>
          <a className="btn btn-line mt-7" href={sectionHref("appointments", defaultLocale)}>
            {t.nav.appointments}
          </a>
        </div>
      </section>
      <Emergency t={t} />
    </PageShell>
  );
}
