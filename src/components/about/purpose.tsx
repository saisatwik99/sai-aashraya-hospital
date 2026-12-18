import type { AboutContent } from "@/content/about";

/** What the hospital is for: the mission, the two visions, and the four ideals. */
export function Purpose({ content }: { content: AboutContent }) {
  const { mission, visions, values } = content.purpose;
  return (
    <section aria-labelledby="mission-title">
      <div className="band on-sandal">
        <div className="wrap split">
          <div>
            <p className="label text-espresso!">{mission.label}</p>
            <h2 id="mission-title" className="display-l mt-4">
              {mission.title}
            </h2>
            <p className="mt-7 max-w-lg font-display text-2xl leading-[1.45] text-pretty">{mission.body}</p>
          </div>
          <div>
            {visions.map((vision) => (
              <div key={vision.label} className="border-t border-white/25 py-6 last:border-b">
                <h3 className="label text-espresso!">{vision.label}</h3>
                <p className="mt-4 font-display text-2xl leading-[1.45] text-pretty">{vision.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="band on-espresso">
        <div className="wrap split">
          <div>
            <h3 className="label">{values.label}</h3>
            <p className="display-m mt-4 max-w-[30rem]">{values.lead}</p>
          </div>
          <div>
            <ul className="border-b border-white/25">
              {values.items.map((value) => (
                <li key={value.english} className="grid grid-cols-2 items-center gap-4 border-t border-white/25 py-5">
                  <p lang="sa" className="font-display text-2xl text-sand">
                    {value.sanskrit}
                  </p>
                  <div>
                    <p className="display-s">{value.english}</p>
                    <p className="small text-white/75">{value.spoken}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-7 max-w-[34rem] text-white/75">{values.closing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
