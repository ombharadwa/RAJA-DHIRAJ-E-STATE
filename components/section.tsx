export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <span className={centered ? "eyebrow" : "eyebrow-rule"}>{eyebrow}</span>
      <h2 className="display-lg mt-4">{title}</h2>
      {body ? <p className="lede mt-4">{body}</p> : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-28 py-20 sm:py-24 lg:py-28 ${className}`}>
      {children}
    </section>
  );
}
