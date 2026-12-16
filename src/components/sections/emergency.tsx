import { phones } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { CallCard } from "../call-card";
import { PulseIcon } from "../icons";
import { body, card, container } from "../styles";

/** Emergency care: what the emergency department takes, what it does not, and the number to call. */
export function Emergency({ t }: { t: Dictionary }) {
  const { emergency, common } = t;
  return (
    <section id="emergency" aria-labelledby="emergency-title" className={container}>
      <div
        className={`reveal grid grid-cols-1 gap-8 bg-heart-pale p-7 ring-1 ring-heart/15 [--dot:var(--heart)] sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-16 lg:py-14 ${card}`}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-heart text-white">
            <PulseIcon className="h-7 w-7" />
          </span>
          <div>
            <p className="eyebrow text-heart">{emergency.label}</p>
            <h2
              id="emergency-title"
              className="title-section mt-3 text-[calc(2.125rem*max(var(--title-scale),0.86))] leading-[max(1.1,var(--title-leading))] sm:text-[calc(2.5rem*max(var(--title-scale),0.86))] lg:text-[calc(2.5rem*max(var(--title-scale),0.86))]"
            >
              {emergency.title}
            </h2>
            <p className="mt-4 max-w-[34rem] text-[17px] leading-[29px] text-pretty text-ink">{emergency.takes}</p>
            <p className={`${body} mt-2 max-w-[34rem]`}>{emergency.doesNotTake}</p>
          </div>
        </div>
        <CallCard
          number={phones.emergency}
          label={emergency.phoneLabel}
          fallback={common.toBeAnnounced}
          tone="heart"
          className="max-w-full self-center justify-self-start lg:justify-self-end"
        />
      </div>
    </section>
  );
}
