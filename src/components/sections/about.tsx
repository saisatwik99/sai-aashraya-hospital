import { constructionStages, hospitalFigures, hospitalPhoto, hospitalStoryUrl } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { ArrowUpRightIcon } from "../icons";
import { Photo } from "../photo";
import { body, card, chip, container, sectionSpace } from "../styles";

/** The hospital itself: what it is, in words, in numbers and in photographs of it being built. */
export function About({ t }: { t: Dictionary }) {
  const { about } = t;
  const [opening, ...paragraphs] = about.paragraphs;
  return (
    <section id="about" aria-labelledby="about-title" className={sectionSpace}>
      <div className={`${container} grid gap-12 lg:grid-cols-[1fr_0.82fr] lg:gap-24`}>
        <div>
          <div className="reveal">
            <p className="eyebrow text-umber-mid">{about.label}</p>
            <h2 id="about-title" className="title-section mt-6 max-w-[30rem]">
              {about.title}
            </h2>
          </div>
          <div className={`${body} mt-10 flex max-w-[35rem] flex-col gap-5`}>
            <p className="reveal font-serif text-[1.4375rem] leading-[1.45] text-ink sm:text-[1.5625rem]">{opening}</p>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="reveal">
                {paragraph}
              </p>
            ))}
          </div>
          <a
            href={hospitalStoryUrl}
            target="_blank"
            rel="noopener"
            className="reveal mt-9 inline-flex min-h-13 items-center gap-2.5 rounded-full px-6 py-2 text-[15.5px] font-semibold text-umber ring-1 ring-umber/25 transition-colors hover:bg-umber hover:text-white"
          >
            {about.linkLabel}
            <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
          </a>

          <dl className="mt-14 grid grid-cols-3 gap-x-5 sm:mt-20 sm:gap-x-8">
            {hospitalFigures.map((figure) => (
              <div key={figure.id} className="reveal flex flex-col-reverse justify-end border-t border-rule pt-5">
                <dt className="mt-2 text-[14px] leading-5 text-ink-soft sm:text-[15.5px]">{about.figures[figure.id]}</dt>
                <dd className="font-serif text-[3rem] leading-none font-light tracking-[-0.035em] text-umber tabular-nums sm:text-[4.5rem]">
                  {figure.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className={`zoom reveal relative self-start overflow-hidden bg-mist lg:sticky lg:top-32 ${card}`}>
          <Photo
            name={hospitalPhoto.photo}
            alt={t.photoAlt[hospitalPhoto.photo]}
            focus={hospitalPhoto.focus}
            sizes="(min-width: 1024px) 500px, 100vw"
            className="aspect-square w-full object-cover"
          />
          <figcaption className={`${chip} bottom-4 left-4`}>{about.hospitalCaption}</figcaption>
        </figure>
      </div>

      <ul className={`${container} mt-16 grid gap-4 sm:mt-24 sm:grid-cols-3 lg:gap-5`}>
        {constructionStages.map((stage) => (
          <li key={stage} className="reveal">
            <figure className="zoom relative overflow-hidden rounded-[1.25rem] bg-mist sm:rounded-[1.5rem]">
              <Photo
                name={stage}
                alt={t.photoAlt[stage]}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className={`${chip} bottom-3 left-3`}>{about.stages[stage]}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
