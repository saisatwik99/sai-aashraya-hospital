import type { Dictionary } from "@/i18n/dictionary";
import { body, container, panel } from "../styles";

/** The questions patients ask most. Each answer opens beneath its question. */
export function Questions({ t }: { t: Dictionary }) {
  const { faqs } = t;
  return (
    <section id="questions" aria-labelledby="questions-title" className={`${panel} bg-mist`}>
      <div className={`${container} grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.45fr] lg:gap-24 lg:py-28`}>
        <div className="reveal">
          <p className="eyebrow text-umber-mid">{faqs.label}</p>
          <h2 id="questions-title" className="title-section mt-6 max-w-[24rem]">
            {faqs.title}
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          {faqs.items.map((item) => (
            <details key={item.question} className="reveal rounded-[1.25rem] bg-white px-6 ring-1 ring-rule sm:px-8">
              <summary className="flex items-center justify-between gap-6 py-6 font-serif text-[1.3125rem] leading-[1.35] tracking-(--serif-tracking) sm:text-[1.5rem]">
                {item.question}
                <PlusMark />
              </summary>
              <p className={`${body} max-w-[36rem] pb-7`}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A plus in a circle. Its upright stroke folds away when the answer is open (see `.faq-plus` in `globals.css`). */
function PlusMark() {
  return (
    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mist text-umber">
      <span className="relative h-3.5 w-3.5">
        <span className="absolute top-1/2 left-0 h-[1.5px] w-3.5 -translate-y-1/2 bg-current" />
        <span className="faq-plus absolute top-0 left-1/2 h-3.5 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300" />
      </span>
    </span>
  );
}
