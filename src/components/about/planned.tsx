import type { AboutContent } from "@/content/about";
import { prose, sectionGap } from "../styles";

/** What is planned and has not begun: teaching and research, and the villages around the hospital. Each part says so. */
export function Planned({ content }: { content: AboutContent }) {
  const { tag, learning, villages } = content.planned;
  return (
    <section aria-labelledby="planned-title" className="band on-tint">
      <div className="wrap">
        <div className="split">
          <div>
            <p className="label">{tag}</p>
            <h2 id="planned-title" className="display-l mt-4">
              {learning.title}
            </h2>
          </div>
          <div className={prose}>
            {learning.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className={`split ${sectionGap} border-t border-line pt-8`}>
          <div>
            <p className="label">{tag}</p>
            <h3 className="display-m mt-4">{villages.title}</h3>
          </div>
          <p className="muted max-w-[34rem]">{villages.body}</p>
        </div>
      </div>
    </section>
  );
}
