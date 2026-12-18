import { storyCampPhotos, storyPhoto } from "@/config/site";
import type { AboutContent } from "@/content/about";
import type { Dictionary } from "@/i18n/dictionary";
import { Photo } from "../photo";
import { credit, lede, photoFrame, prose, sectionGap } from "../styles";

/** How the hospital came to be: nine years of medicare camps, and the need they kept meeting. */
export function Story({ content, t }: { content: AboutContent; t: Dictionary }) {
  const { story } = content;
  return (
    <section aria-labelledby="story-title">
      <div className="wrap band">
        <div className="split">
          <div>
            <h2 id="story-title" className="display-l">
              {story.title}
            </h2>
            <p className={`${lede} mt-6`}>{story.opening}</p>
            <figure className={`${photoFrame} mt-8`}>
              <Photo
                name={storyPhoto.photo}
                alt={t.photoAlt[storyPhoto.photo]}
                focus={storyPhoto.focus}
                sizes="(min-width: 60rem) 45vw, 100vw"
                className="aspect-[5/4] w-full object-cover"
              />
              <figcaption className={`${credit} px-5 pt-10 pb-4`}>{t.hero.photoCaption}</figcaption>
            </figure>
          </div>

          <div>
            <div className={prose}>
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <figure className="mt-8">
              <div className="grid grid-cols-2 gap-3 sm:gap-6">
                {storyCampPhotos.map(({ photo, focus }) => (
                  <div key={photo} className={photoFrame}>
                    <Photo
                      name={photo}
                      alt={t.photoAlt[photo]}
                      focus={focus}
                      sizes="(min-width: 60rem) 22vw, 50vw"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <figcaption className="small muted mt-3">{t.common.campPhotosNote}</figcaption>
            </figure>
          </div>
        </div>

        {story.chapters.map((chapter) => (
          <div key={chapter.title} className={`split ${sectionGap} border-t border-line pt-8`}>
            <h3 className="display-m">{chapter.title}</h3>
            <div className={prose}>
              {chapter.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <figure className="band on-tint">
        <div className="wrap">
          <blockquote className="display-m max-w-[56rem]">“{story.quote.text}”</blockquote>
          <figcaption className="small muted mt-6">{story.quote.source}</figcaption>
        </div>
      </figure>
    </section>
  );
}
