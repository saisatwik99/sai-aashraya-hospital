import { campPhotos, serviceAreas } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { Photo } from "../photo";
import { body, card, chip, container, sectionSpace } from "../styles";

/** The two kinds of care the hospital gives, with photographs from the medicare camps. */
export function Services({ t }: { t: Dictionary }) {
  const { services, common } = t;
  return (
    <section id="services" aria-labelledby="services-title" className={sectionSpace}>
      <div className={`${container} reveal grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-24`}>
        <div>
          <p className="eyebrow text-umber-mid">{services.label}</p>
          <h2 id="services-title" className="title-section mt-6">
            {services.title}
          </h2>
        </div>
        <p className={`${body} max-w-[26rem] lg:pb-2 lg:text-[19px] lg:leading-[32px]`}>{services.lead}</p>
      </div>

      <div className={`${container} mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-5`}>
        {serviceAreas.map((area) => {
          const { title, body: description } = services.areas[area.id];
          return (
            <article key={area.id} className={`zoom reveal relative overflow-hidden bg-umber-deep ${card}`}>
              <Photo
                name={area.photo}
                alt={t.photoAlt[area.photo]}
                focus={area.focus}
                sizes="(min-width: 768px) 580px, 100vw"
                className="aspect-[3/4] w-full object-cover grayscale sm:aspect-[4/5] lg:aspect-[6/7]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-umber-deep via-umber-deep/80 to-transparent px-6 pt-36 pb-7 text-white sm:px-9 sm:pb-9">
                <h3 className="title-card font-light sm:text-[calc(2.25rem*var(--title-scale))]">{title}</h3>
                <p className="mt-3 max-w-[27rem] text-[16px] leading-[26px] text-pretty text-white/85 sm:text-[17px] sm:leading-[28px]">
                  {description}
                </p>
              </div>
              <span className={`${chip} top-4 left-4`}>{common.campChip}</span>
            </article>
          );
        })}
      </div>

      <div className={`${container} mt-4 lg:mt-5`}>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {campPhotos.map((photo) => (
            <li key={photo} className="zoom reveal overflow-hidden rounded-[1.25rem] bg-mist sm:rounded-[1.5rem]">
              <Photo
                name={photo}
                alt={t.photoAlt[photo]}
                sizes="(min-width: 1024px) 290px, 50vw"
                className="aspect-[4/3] w-full object-cover grayscale"
              />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] leading-6 text-ink-soft">{common.campPhotosNote}</p>
      </div>
    </section>
  );
}
