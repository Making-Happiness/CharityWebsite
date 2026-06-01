import Badge from "../ui/Badge";

export default function SectionHeader({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-navy-500 sm:text-lg">{description}</p> : null}
    </div>
  );
}
