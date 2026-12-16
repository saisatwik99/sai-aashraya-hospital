import type { Dictionary } from "@/i18n/dictionary";
import { localeInfo, locales } from "@/i18n/locales";
import { container, panel } from "../styles";

/** The promise that care is free and that the hospital works through no agents, in all five languages. */
export function FreeCare({ t }: { t: Dictionary }) {
  const { freeCare } = t;
  return (
    <section
      aria-labelledby="free-title"
      className={`${panel} mt-3 bg-sandal-pale text-umber-deep [--dot:var(--umber-mid)] sm:mt-4 lg:mt-5`}
    >
      <div className={`${container} grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:py-28`}>
        <div className="reveal">
          <p className="eyebrow text-umber-mid">{freeCare.label}</p>
          <h2 id="free-title" className="title-section mt-6 max-w-[30rem]">
            {freeCare.title}
          </h2>
          <ul className="mt-10 flex max-w-[32rem] flex-col border-b border-umber/15">
            {freeCare.points.map((point) => (
              <li key={point} className="border-t border-umber/15 py-[18px] text-[17px] leading-[28px]">
                {point}
              </li>
            ))}
          </ul>
        </div>

        <ul className="reveal flex flex-col justify-center lg:border-l lg:border-umber/15 lg:pl-24">
          {locales.map((code) => (
            <li key={code} lang={code} className="flex flex-col gap-1.5 border-b border-umber/15 py-5 last:border-b-0">
              <span className="text-[12.5px] leading-5 text-umber-mid">{localeInfo[code].name}</span>
              <span className="text-[22px] leading-[1.4] font-medium sm:text-[26px]">{localeInfo[code].freeSentence}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
