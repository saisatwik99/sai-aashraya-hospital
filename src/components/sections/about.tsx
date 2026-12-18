import { hospitalFigures, hospitalPhoto, hospitalStoryUrl } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { type Locale, localePath } from "@/i18n/locales";
import { pageHref } from "@/lib/links";
import { ArrowRightIcon } from "../icons";
import { Photo } from "../photo";
import { SectionHeading } from "./section-heading";

export function About({ t, locale }: { t: Dictionary; locale: Locale }) {
  const { about } = t;
  const href = pageHref("about", locale);
  const hasLocalPage = href !== localePath(locale);
  const link = hasLocalPage ? { href } : { href: hospitalStoryUrl, target: "_blank", rel: "noopener" };

  return (
    <section id="about" aria-labelledby="about-title">
      <figure className="campus">
        <Photo
          name={hospitalPhoto.photo}
          alt={t.photoAlt[hospitalPhoto.photo]}
          focus={hospitalPhoto.focus}
          sizes="100vw"
        />
        <figcaption className="credit">
          <span className="wrap" style={{ display: "block" }}>
            {about.hospitalCaption}
          </span>
        </figcaption>
      </figure>
      <div className="band">
        <div className="wrap">
          <div className="split">
            <SectionHeading id="about-title" label={about.label} title={about.title} />
            <div className="about-words">
              {about.paragraphs.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <a {...link} className="btn btn-line">
                {hasLocalPage ? about.pageLabel : about.linkLabel}
                <ArrowRightIcon />
              </a>
            </div>
          </div>
          <dl className="figures">
            {hospitalFigures.map(({ id, value }) => (
              <div key={id}>
                <dt>{about.figures[id]}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
