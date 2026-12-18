import { heroSlides } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { ArrowRightIcon } from "../icons";
import { Photo } from "../photo";
import { HeroSlideshow } from "./hero-slideshow";

export function Hero({ t }: { t: Dictionary }) {
  const { hero } = t;
  const slides = heroSlides.map(({ photo, crop, caption }, index) => ({
    id: photo,
    caption: hero[caption],
    image: (
      <Photo
        name={photo}
        alt={t.photoAlt[photo]}
        className={crop}
        priority={index === 0}
        sizes={crop === "hospital"
          ? "(max-aspect-ratio: 1/1) 135svh, (max-width: 42rem) 100vw, max(78vw, 214svh)"
          : "(max-aspect-ratio: 1/1) 90svh, (max-width: 42rem) 100vw, max(78vw, 135svh)"}
      />
    ),
  }));

  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroSlideshow slides={slides} labels={hero}>
        <div className="wrap hero-words">
          <h1 id="hero-title" className="display-xl">
            {hero.title.map((line) => <span className="block" key={line}>{line} </span>)}
          </h1>
          <p className="lead">{hero.lead}</p>
          <div className="hero-actions">
            <a className="btn btn-light" href="#appointments">
              {hero.primary}
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </HeroSlideshow>
    </section>
  );
}
