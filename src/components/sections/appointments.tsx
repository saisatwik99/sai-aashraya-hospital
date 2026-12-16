import { appointmentPhoto, appointmentSteps, phones } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { telHref } from "@/lib/format";
import { CalendarIcon, PapersIcon, PhoneIcon } from "../icons";
import { Photo } from "../photo";
import { body, card, chip, container } from "../styles";

const stepIcons = { call: PhoneIcon, visit: CalendarIcon, papers: PapersIcon };

/** How to receive care: three steps side by side, then the helpline. Appointments are made by telephone only. */
export function Appointments({ t }: { t: Dictionary }) {
  const { appointments, common } = t;
  return (
    <section id="appointments" aria-labelledby="appointments-title" className="pb-4 lg:pb-5">
      <div className={`${container} reveal grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-24`}>
        <div>
          <p className="eyebrow text-umber-mid">{appointments.label}</p>
          <h2 id="appointments-title" className="title-section mt-6">
            {appointments.title}
          </h2>
        </div>
        <p className={`${body} max-w-[27rem] lg:pb-2`}>{appointments.lead}</p>
      </div>

      <ol className={`${container} mt-12 grid gap-4 sm:mt-16 md:grid-cols-3 lg:gap-5`}>
        {appointmentSteps.map((id, i) => {
          const StepIcon = stepIcons[id];
          const step = appointments.steps[id];
          return (
            <li key={id} className={`reveal bg-white p-7 ring-1 ring-rule sm:p-8 lg:p-10 ${card}`}>
              <div className="flex items-start justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-umber text-sandal">
                  <StepIcon className="h-7 w-7" />
                </span>
                <span aria-hidden className="font-serif text-[3.5rem] leading-[0.9] font-light text-umber/20">
                  {i + 1}
                </span>
              </div>
              <h3 className="title-card mt-9 lg:mt-12">{step.title}</h3>
              <p className={`${body} mt-3`}>{step.body}</p>
            </li>
          );
        })}
      </ol>

      <div className={`${container} mt-4 lg:mt-5`}>
        <div className={`reveal grid overflow-hidden bg-umber text-white lg:grid-cols-[1.08fr_0.92fr] ${card}`}>
          <div className="flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <p className="eyebrow text-sandal">{appointments.phoneLabel}</p>
            <p className="title-section mt-6 tabular-nums">{phones.helpline ?? common.toBeAnnounced}</p>
            <p className="mt-6 max-w-[26rem] text-[17px] leading-[29px] text-pretty text-white/80">{appointments.notice}</p>
            {phones.helpline && (
              <a href={telHref(phones.helpline)} className="btn btn-sandal mt-9 self-start">
                {appointments.callLabel}
                <span className="btn-arrow">
                  <PhoneIcon className="h-[18px] w-[18px]" />
                </span>
              </a>
            )}
            <p className="mt-10 max-w-[26rem] border-t border-white/15 pt-6 text-[15.5px] leading-[26px] text-white/70">
              {appointments.after}
            </p>
          </div>
          <figure className="zoom relative m-3 mt-0 aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-umber-deep sm:m-4 sm:mt-0 sm:rounded-[1.375rem] lg:mt-4 lg:aspect-auto">
            <Photo
              name={appointmentPhoto.photo}
              alt={t.photoAlt[appointmentPhoto.photo]}
              focus={appointmentPhoto.focus}
              sizes="(min-width: 1024px) 540px, 94vw"
              className="absolute inset-0 h-full w-full object-cover grayscale"
            />
            <figcaption className={`${chip} bottom-4 left-4`}>{common.campChip}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
