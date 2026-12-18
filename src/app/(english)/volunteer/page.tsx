import { ArrowRightIcon, Kolam } from "@/components/icons";
import { PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { prose, row } from "@/components/styles";
import { hospitalUpdateUrl, volunteerUrl } from "@/config/site";
import { volunteer } from "@/content/volunteer";
import { getDictionary } from "@/i18n/get-dictionary";
import { defaultLocale } from "@/i18n/locales";

export const metadata = volunteer.meta;

export default function VolunteerPage() {
  const t = getDictionary(defaultLocale);
  const { clinical, team, contact } = volunteer;
  return (
    <PageShell locale={defaultLocale} t={t} current="volunteer">
      <section className="on-espresso" aria-labelledby="volunteer-title">
        <div className="wrap split items-center py-14 lg:py-24">
          <div>
            <p className="label">{volunteer.label}</p>
            <h1 id="volunteer-title" className="display-xl mt-5 max-w-[9em]">{volunteer.title}</h1>
            <p className="lead mt-7 max-w-md text-white/85">{volunteer.opening}</p>
            <a href="#offer" className="btn btn-light mt-8">
              {contact.title}
              <ArrowRightIcon />
            </a>
          </div>
          <figure>
            <Photo
              name="camp"
              alt={t.photoAlt.camp}
              sizes="(min-width: 60rem) 45vw, 100vw"
              className="aspect-[5/4] w-full rounded-sm object-cover"
              priority
            />
            <figcaption className="small mt-3 text-white/75">{t.hero.photoCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap band split" aria-labelledby="clinical-title">
        <div>
          <h2 id="clinical-title" className="display-l">{clinical.title}</h2>
          <p className="lead mt-5 max-w-md">{clinical.lead}</p>
          <p className="small muted mt-6 max-w-md">{clinical.note}</p>
        </div>
        <dl>
          {clinical.groups.map(({ title, roles }) => (
            <div key={title} className={row}>
              <dt className="display-s">{title}</dt>
              <dd className="muted mt-3">{roles}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="on-tint band" aria-labelledby="team-title">
        <div className="wrap split">
          <div>
            <h2 id="team-title" className="display-l">{team.title}</h2>
            <div className={`${prose} mt-6`}>
              {team.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <figure className="self-center lg:pl-10">
            <blockquote className="display-m">“{team.quote}”</blockquote>
            <figcaption className="small mt-5">
              <a className="link" href={hospitalUpdateUrl} target="_blank" rel="noopener">{team.source}</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap split band" id="offer" aria-labelledby="offer-title">
        <div>
          <Kolam />
          <h2 className="display-l mt-5" id="offer-title">{contact.title}</h2>
        </div>
        <div>
          <p className="display-s">{volunteer.invitation}</p>
          <p className="muted mt-5">{contact.body}</p>
          <a href={volunteerUrl} className="btn btn-dark mt-8" target="_blank" rel="noopener">
            {contact.link}
            <ArrowRightIcon />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
