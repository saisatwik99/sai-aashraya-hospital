import { phones } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { telHref } from "@/lib/format";
import { SectionHeading } from "./section-heading";

export function Emergency({ t }: { t: Dictionary }) {
  const { emergency, common } = t;
  const number = phones.emergency;
  return (
    <section id="emergency" className="emergency band" aria-labelledby="emergency-title">
      <div className="wrap">
        <div className="split">
          <SectionHeading
            id="emergency-title"
            label={
              <>
                <span className="pulse-dot" aria-hidden="true" />
                {emergency.label}
              </>
            }
            title={emergency.title}
          />
          <div className="emergency-words">
            <p>{emergency.takes}</p>
            <p className="muted">{emergency.doesNotTake}</p>
            <p className="label">{emergency.phoneLabel}</p>
            <p className="display-m">
              {number ? <a href={telHref(number)}>{number}</a> : common.toBeAnnounced}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
