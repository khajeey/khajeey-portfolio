import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, desc, align = "left" }: Props) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-[640px] text-center" : "max-w-[680px]"}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="section-title mt-5">{title}</h2>
      </Reveal>
      {desc && (
        <Reveal delay={0.16}>
          <p className="lead mt-5">{desc}</p>
        </Reveal>
      )}
    </div>
  );
}
