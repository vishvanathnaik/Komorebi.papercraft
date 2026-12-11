import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
  as: Tag = "h2",
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  as?: "h1" | "h2";
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <Tag id={id} className={Tag === "h1" ? "text-4xl md:text-6xl" : "text-3xl md:text-[2.6rem]"}>
        {title}
      </Tag>
      {children ? <div className="mt-4 text-lg text-sumi-soft">{children}</div> : null}
    </div>
  );
}
