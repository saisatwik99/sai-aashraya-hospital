import { appointmentSteps, phones } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionary";
import { telHref } from "@/lib/format";
import { SectionHeading } from "./section-heading";

export function Appointments({ t }: { t: Dictionary }) {
  const { appointments, common } = t;
  const { helpline } = phones;
  return (
    <section id="appointments" className="band on-espresso" aria-labelledby="appointments-title">
      <div className="wrap split">
        <SectionHeading
          id="appointments-title"
          label={appointments.label}
          title={appointments.title}
          lead={appointments.lead}
        >
          <a href="#eligibility" className="link mt-5">{t.updates.eligibilityLabel}</a>
          <div className="helpline">
            <p className="label">{appointments.phoneLabel}</p>
            <p className="display-l">
              {helpline ? <a href={telHref(helpline)}>{helpline}</a> : common.toBeAnnounced}
            </p>
            <p>{appointments.notice}</p>
          </div>
        </SectionHeading>
        <div>
          <ol className="rows steps">
            {appointmentSteps.map((id, index) => {
              const { title, body } = appointments.steps[id];
              return (
                <li key={id}>
                  <b aria-hidden="true">{index + 1}</b>
                  <div>
                    <h3 className="display-s">{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="after">{appointments.after}</p>
        </div>
      </div>
    </section>
  );
}
