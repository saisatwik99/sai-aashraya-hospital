import { heroSlides } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { type Locale, localeInfo, locales } from "@/i18n/locales";
import { Accent } from "../accent";
import { ArrowRightIcon } from "../icons";
import { panel, riseAfter } from "../styles";
import { HeroSlideshow } from "./hero-slideshow";

/** The top of the page: the promise, the two ways on, and photographs of care. */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const { hero } = t;
  const slides = heroSlides.map((slide) => ({ ...slide, alt: t.photoAlt[slide.photo] }));
  const otherLocales = locales.filter((code) => code !== locale);

  return (
    <section aria-labelledby="hero-title" className={`${panel} mt-3 bg-umber text-white sm:mt-4 lg:mt-5`}>
      <div className="grid lg:min-h-[46rem] lg:grid-cols-[1.14fr_0.86fr]">
        <div className="flex flex-col justify-center px-6 pt-32 pb-10 sm:px-12 sm:pt-40 sm:pb-14 lg:pt-36 lg:pr-12 lg:pb-12 lg:pl-12 xl:pl-[max(3rem,calc((100vw-76rem)/2+0.75rem))]">
          <p className="rise eyebrow text-sandal max-sm:text-[calc(10.5px*var(--label-scale))] max-sm:tracking-[calc(var(--label-tracking)*0.7)]">
            {hero.place}
          </p>
          <h1 id="hero-title" className="rise title-hero mt-7" style={riseAfter(90)}>
            {hero.title.map((line) => (
              <span key={line} className="block">
                <Accent text={line} word={hero.titleAccent} className="pr-[0.04em] text-sandal" />
              </span>
            ))}
          </h1>
          <p
            className="rise mt-8 max-w-[31rem] text-[17.5px] leading-[30px] text-pretty text-white/80 sm:text-[19px] sm:leading-[32px]"
            style={riseAfter(200)}
          >
            {hero.lead}
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={riseAfter(290)}>
            <a href="#appointments" className="btn btn-sandal">
              {hero.primary}
              <span className="btn-arrow">
                <ArrowRightIcon className="h-[18px] w-[18px]" />
              </span>
            </a>
            <a href="#services" className="btn btn-ghost">
              {hero.secondary}
            </a>
          </div>

          {/* "Free" in the page's language, then in the other four, so that every reader finds their own. */}
          <p
            className="rise mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-6 text-[17px] leading-8 text-white/90 sm:mt-14 sm:gap-x-5 sm:text-[18px]"
            style={riseAfter(380)}
          >
            <span className="eyebrow text-sandal max-sm:hidden">{localeInfo[locale].free}</span>
            {otherLocales.map((code) => (
              <span key={code} lang={code}>
                {localeInfo[code].free}
              </span>
            ))}
          </p>
        </div>

        <div
          className="rise m-3 mt-0 aspect-[4/5] overflow-hidden rounded-[1.375rem] sm:m-4 sm:mt-0 sm:rounded-[1.75rem] lg:mt-4 lg:aspect-auto"
          style={riseAfter(200)}
        >
          <HeroSlideshow slides={slides} caption={hero.photoCaption} label={hero.slideshow} slideLabel={hero.slide} />
        </div>
      </div>
    </section>
  );
}
