import { makingPhotos } from "@/config/site";
import type { AboutContent } from "@/content/about";
import { Photo } from "../photo";
import { credit, lede, photoFrame, prose, sectionGap } from "../styles";

/** The hospital being built, in words and in six dated photographs of the site. */
export function Making({ content }: { content: AboutContent }) {
  const { making } = content;
  return (
    <section aria-labelledby="making-title" className="wrap band">
      <div className="split">
        <div>
          <p className="label">{making.label}</p>
          <h2 id="making-title" className="display-l mt-4">
            {making.title}
          </h2>
        </div>
        <div>
          <div className={prose}>
            {making.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className={`${lede} mt-7`}>{making.closing}</p>
        </div>
      </div>

      <ol className={`${sectionGap} grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
        {makingPhotos.map((photo) => (
          <li key={photo}>
            <figure className={photoFrame}>
              <Photo
                name={photo}
                alt={content.photoAlt[photo]}
                sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className={`${credit} px-5 pt-10 pb-4`}>{making.dates[photo]}</figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </section>
  );
}
