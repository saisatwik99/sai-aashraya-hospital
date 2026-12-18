import type { AboutContent } from "@/content/about";
import { prose, row, sectionGap } from "../styles";

/** Who serves in the hospital, and who guides it: the trustees, the core team and the advisers. */
export function People({ content }: { content: AboutContent }) {
  const { people } = content;
  return (
    <section aria-labelledby="people-title" className="band on-tint">
      <div className="wrap">
        <div className="split">
          <div>
            <p className="label">{people.label}</p>
            <h2 id="people-title" className="display-l mt-4">
              {people.title}
            </h2>
          </div>
          <div className={prose}>
            {people.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className={`${sectionGap} grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-12`}>
          {people.groups.map((group) => (
            <div key={group.title}>
              <h3 className="label">{group.title}</h3>
              <ul className="mt-5">
                {group.members.map((member) => (
                  <li key={member.name} className={row}>
                    <p className="display-s">{member.name}</p>
                    {member.role && <p className="small muted mt-1">{member.role}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
