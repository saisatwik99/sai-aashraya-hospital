import { mainSite, mainSiteLabel, pillars } from "@/config/site";
import type { AboutContent } from "@/content/about";
import type { Dictionary } from "@/i18n/dictionary";
import { Photo } from "../photo";
import { photoFrame, prose, sectionGap } from "../styles";
import { photoAlt } from "./photo-alt";

/** Whose hospital this is: Sai Aashraya Trust, the question it began with, and the four pillars of its Seva. */
export function Trust({ content, t }: { content: AboutContent; t: Dictionary }) {
  const { trust } = content;
  return (
    <section aria-labelledby="trust-title" className="wrap band">
      <div className="split">
        <div>
          <p className="label">{trust.label}</p>
          <h2 id="trust-title" className="display-l mt-4">
            {trust.title}
          </h2>
          <p className="muted mt-10 max-w-[30rem]">{trust.question.before}</p>
          <blockquote className="display-m mt-4 max-w-[32rem]">“{trust.question.asked}”</blockquote>
        </div>
        <div className="max-w-[34rem]">
          <div className={prose}>
            <p>{trust.question.after}</p>
            {trust.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="small muted mt-8 border-t border-line pt-5">{trust.registration}</p>
          <a href={mainSite} target="_blank" rel="noopener" className="link mt-5">
            {mainSiteLabel}
          </a>
        </div>
      </div>

      <div className={sectionGap}>
        <h3 className="label border-t border-line pt-8">{trust.pillarsTitle}</h3>
        <p className="mt-4 max-w-[48rem] font-display text-2xl leading-[1.45] text-pretty">{trust.impact}</p>
        <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ id, photo, focus }) => {
            const pillar = trust.pillars[id];
            return (
              <li key={id}>
                <div className={photoFrame}>
                  <Photo
                    name={photo}
                    alt={photoAlt(photo, content, t)}
                    focus={focus}
                    sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 50vw, 100vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <h4 className="display-m mt-6">{pillar.title}</h4>
                <p className="mt-2.5 text-pretty">{pillar.line}</p>
                <p className="muted mt-2 text-pretty">{pillar.figure}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
