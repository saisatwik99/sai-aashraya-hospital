import type { AboutContent } from "@/content/about";
import { row, sectionGap } from "../styles";

/** What stands on the five acres: the hospital in numbers, then its clinical, family and green sides. */
export function Campus({ content }: { content: AboutContent }) {
  const { campus } = content;
  return (
    <section aria-labelledby="campus-title" className="wrap band">
      <p className="label">{campus.label}</p>
      <h2 id="campus-title" className="display-l mt-4">
        {campus.title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>

      <dl className="mt-[clamp(3rem,6vw,5.5rem)] grid grid-cols-2 gap-6 md:grid-cols-4">
        {campus.figures.map((figure) => (
          <div key={figure.label} className="flex flex-col-reverse justify-end border-t border-line pt-5">
            <dt className="muted mt-2.5 max-w-[14rem]">{figure.label}</dt>
            <dd className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-none tracking-[-0.02em]">
              {figure.value}
            </dd>
          </div>
        ))}
      </dl>

      {campus.parts.map((part) => (
        <div key={part.title} className={`split ${sectionGap}`}>
          <div>
            <h3 className="display-m">{part.title}</h3>
            {part.intro && <p className="muted mt-5 max-w-[30rem]">{part.intro}</p>}
          </div>
          <div>
            <ul>
              {part.items.map((item) => (
                <li key={item} className={row}>
                  {item}
                </li>
              ))}
            </ul>
            {part.closing && <p className="muted mt-7 max-w-[34rem]">{part.closing}</p>}
          </div>
        </div>
      ))}

      <p className={`display-m ${sectionGap} max-w-[56rem]`}>
        {campus.trees.before} “<span lang="hi">{campus.trees.hindi}</span>”, {campus.trees.after}
      </p>
    </section>
  );
}
