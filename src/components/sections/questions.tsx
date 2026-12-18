import type { Dictionary } from "@/i18n/dictionary";
import { PlusIcon } from "../icons";
import { SectionHeading } from "./section-heading";

export function Questions({ t }: { t: Dictionary }) {
  const { faqs } = t;
  return (
    <section id="questions" className="questions band on-tint" aria-labelledby="questions-title">
      <div className="wrap split">
        <SectionHeading id="questions-title" label={faqs.label} title={faqs.title} />
        <div>
          {faqs.items.map(({ question, answer }) => (
            <details key={question}>
              <summary className="display-s">
                {question}
                <PlusIcon />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
