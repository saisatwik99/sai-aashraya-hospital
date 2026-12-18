"use client";

import { useEffect, useRef, useState } from "react";
import { heroSlideDuration } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { fill } from "@/lib/format";
import { ArrowRightIcon } from "../icons";

type SlideshowProps = {
  slides: { id: string; caption: string; image: React.ReactNode }[];
  labels: Dictionary["hero"];
  children: React.ReactNode;
};

/** Only the images and captions rotate. The heading and appointment link never move or lose focus. */
export function HeroSlideshow({ slides, labels, children }: SlideshowProps) {
  const gallery = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = slides.length;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || count < 2 || !gallery.current) return;
    let timer: number | undefined;
    let visible = false;
    const schedule = () => {
      window.clearInterval(timer);
      if (!visible || document.hidden) return;
      timer = window.setInterval(() => setActive((index) => (index + 1) % count), heroSlideDuration);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(gallery.current);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      window.clearInterval(timer);
    };
  }, [playing, count]);

  function select(offset: number) {
    setPlaying(false);
    setActive((index) => (index + offset + count) % count);
  }

  return (
    <>
      <div className="hero-gallery" ref={gallery}>
        {slides.map((slide, index) => (
          <div key={slide.id} aria-hidden={index !== active}>{slide.image}</div>
        ))}
      </div>
      {children}
      <div className="wrap">
        <div className="hero-foot">
          <p className="credit">{slides[active].caption}</p>
          {count > 1 && (
            <div className="gallery-controls" role="group" aria-label={labels.slideshow}>
              <button type="button" data-previous aria-label={labels.previous} onClick={() => select(-1)}>
                <ArrowRightIcon />
              </button>
              <span className="counter" aria-live={playing ? "off" : "polite"}>
                <span aria-hidden="true">{active + 1} / {count}</span>
                <span className="sr-only">{fill(labels.slide, { current: active + 1, total: count })}</span>
              </span>
              <button type="button" data-next aria-label={labels.next} onClick={() => select(1)}>
                <ArrowRightIcon />
              </button>
              <button
                type="button"
                data-playback
                aria-label={playing ? labels.pause : labels.play}
                onClick={() => setPlaying(!playing)}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d={playing ? "M5 3h3v14H5zm7 0h3v14h-3z" : "M5 2l12 8-12 8z"} />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
