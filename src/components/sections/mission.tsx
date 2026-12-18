import type { Dictionary } from "@/i18n/dictionary";
import { getDictionary } from "@/i18n/get-dictionary";
import { locales } from "@/i18n/locales";
import { Kolam } from "../icons";

export function Mission({ t }: { t: Dictionary }) {
  return (
    <section className="mission band on-sandal" aria-labelledby="mission-title">
      <div className="wrap split">
        <div>
          <Kolam />
          <h2 id="mission-title" className="display-l">{t.mission.title}</h2>
          <p className="lead">{t.mission.body}</p>
        </div>
        <ul className="promise-lines">
          {locales.map((code) => (
            <li key={code} lang={code}>{getDictionary(code).mission.promise}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
