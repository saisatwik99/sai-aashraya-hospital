import { campusPhoto } from "@/config/site";
import type { AboutContent } from "@/content/about";
import { Photo } from "../photo";
import { credit } from "../styles";

/** The top of the page: its title, the hospital in one sentence, and the hospital seen from the air. */
export function Opening({ content }: { content: AboutContent }) {
  const { opening } = content;
  return (
    <section aria-labelledby="about-title">
      <div className="wrap split items-end py-[clamp(3rem,6vw,5.5rem)]">
        <div>
          <p className="label">{opening.label}</p>
          <h1 id="about-title" className="display-xl mt-4">
            {opening.title}
          </h1>
        </div>
        <div className="max-w-[30rem]">
          <p className="lead muted">{opening.lead}</p>
          <nav className="small mt-6 flex flex-wrap gap-x-6 gap-y-3" aria-label="On this page">
            <a className="link" href="#story-title">Our story</a>
            <a className="link" href="#mission-title">Mission &amp; values</a>
            <a className="link" href="#trust-title">The Trust</a>
            <a className="link" href="#gallery">Photo gallery</a>
          </nav>
        </div>
      </div>

      <figure className="relative bg-tint">
        <Photo
          name={campusPhoto.photo}
          alt={content.photoAlt[campusPhoto.photo]}
          focus={campusPhoto.focus}
          sizes="100vw"
          priority
          className="aspect-[4/3] w-full object-cover sm:aspect-[2/1] lg:h-[min(46rem,78vh)]"
        />
        <figcaption className={`${credit} pt-16 pb-5`}>
          <span className="wrap block">{opening.photoCaption}</span>
        </figcaption>
      </figure>
    </section>
  );
}
