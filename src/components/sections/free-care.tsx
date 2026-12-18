import type { Dictionary } from "@/i18n/dictionary";
import { SectionHeading } from "./section-heading";

export function FreeCare({ t }: { t: Dictionary }) {
  const { freeCare } = t;
  return (
    <section className="band" aria-labelledby="free-title">
      <div className="wrap split">
        <SectionHeading id="free-title" label={freeCare.label} title={freeCare.title} />
        <ul className="rows">
          {freeCare.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
