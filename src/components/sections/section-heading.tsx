import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  label: ReactNode;
  title: string;
  lead?: string;
  children?: ReactNode;
};

export function SectionHeading({ id, label, title, lead, children }: SectionHeadingProps) {
  return (
    <div className="head">
      <p className="label">{label}</p>
      <h2 id={id} className="display-l">
        {title}
      </h2>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}
