import { hospitalUpdateUrl } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { SectionHeading } from "./section-heading";

export function Updates({ t: { updates } }: { t: Dictionary }) {
  return (
    <section id="updates" className="wrap band pb-0" aria-labelledby="updates-title">
      <div className="split border-b border-line pb-12 sm:pb-16">
        <SectionHeading id="updates-title" label={updates.label} title={updates.title} lead={updates.body}>
          <a className="link small mt-5" href={hospitalUpdateUrl} target="_blank" rel="noopener">
            {updates.readMore}
          </a>
        </SectionHeading>
        <div className="max-w-[34rem]">
          <h3 className="display-m" id="eligibility">{updates.eligibilityLabel}</h3>
          <p className="muted mt-4">{updates.eligibility}</p>
        </div>
      </div>
    </section>
  );
}
