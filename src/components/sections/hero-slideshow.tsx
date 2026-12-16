"use client";

import { useEffect, useState } from "react";
import { type FramedPhoto, heroSlideDuration } from "@/config/site";
import { fill } from "@/lib/format";
import { Photo } from "../photo";
import { chip } from "../styles";

type Slide = FramedPhoto & { alt: string };

type HeroSlideshowProps = {
  slides: Slide[];
  /** The note on the photographs that says where they were taken. */
  caption: string;
  /** What a screen reader calls the row of dots: "Photographs". */
  label: string;
  /** What it calls each dot: "Photograph {current} of {total}". */
  slideLabel: string;
};

/*
 * The photographs at the top of the page, one fading into the next. They
 * move on by themselves, pause while the reader points at them or tabs into
 * them, and stay still for a reader who has asked for less motion. The dots
 * show which photograph is in view and let the reader choose one.
 */
export function HeroSlideshow({ slides, caption, label, slideLabel }: HeroSlideshowProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((active + 1) % slides.length), heroSlideDuration);
    return () => window.clearTimeout(timer);
  }, [active, paused, slides.length]);

  return (
    <figure
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative h-full overflow-hidden bg-umber-deep"
    >
      {slides.map((slide, i) => {
        const shown = i === active;
        return (
          <div
            key={slide.photo}
            aria-hidden={!shown}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out motion-reduce:transition-none ${
              shown ? "opacity-100" : "opacity-0"
            }`}
          >
            <Photo
              name={slide.photo}
              alt={slide.alt}
              focus={slide.focus}
              sizes="(min-width: 1024px) 42vw, 94vw"
              priority={i === 0}
              className={`h-full w-full object-cover transition-transform duration-[7000ms] ease-out motion-reduce:transition-none ${
                shown ? "scale-100" : "scale-[1.06]"
              }`}
            />
          </div>
        );
      })}

      <figcaption className={`${chip} bottom-4 left-4`}>{caption}</figcaption>

      {slides.length > 1 && (
        <div
          role="group"
          aria-label={label}
          className="absolute top-4 right-4 flex items-center rounded-full bg-umber-deep/65 px-1.5 backdrop-blur-md lg:top-auto lg:bottom-4"
        >
          {slides.map((slide, i) => (
            <button
              key={slide.photo}
              type="button"
              aria-label={fill(slideLabel, { current: i + 1, total: slides.length })}
              aria-current={i === active ? "true" : undefined}
              onClick={() => setActive(i)}
              className="flex h-7 min-w-6 items-center justify-center px-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  i === active ? "w-6 bg-sandal" : "w-1.5 bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
