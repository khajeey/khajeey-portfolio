import { site } from "@/lib/site";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";
import SectionHeading from "./ui/SectionHeading";

function mono(name: string) {
  const map: Record<string, string> = {
    React: "Re",
    TypeScript: "Ts",
    JavaScript: "Js",
    "Next.js": "Nx",
    PostgreSQL: "Pg",
    Supabase: "Sb",
    "Tailwind CSS": "Tw",
    "Node.js": "No",
    Git: "Gi",
    "REST APIs": "Api",
  };
  return map[name] ?? name.slice(0, 2);
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Toolbox"
          title={<>The stack I <span className="gradient-text">build with</span></>}
          desc="Technologies I reach for daily to design, build, and ship production-grade products."
          align="center"
        />

        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {site.skills.map((skill, i) => (
            <Reveal key={skill} delay={(i % 5) * 0.06}>
              <div style={{ animation: `floaty ${5 + (i % 4)}s ease-in-out ${i * 0.25}s infinite` }}>
                <TiltCard intensity={14} glare={false} className="[perspective:700px]">
                  <div className="card flex items-center gap-3.5 px-5 py-4 transition-all duration-400 hover:-translate-y-1 hover:border-[color:var(--line-2)] hover:shadow-[0_18px_40px_-20px_rgba(47,230,255,0.5)]">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[15px] font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        background: "linear-gradient(140deg, rgba(59,116,255,0.22), rgba(160,107,255,0.18))",
                        border: "1px solid var(--line-2)",
                        transform: "translateZ(28px)",
                      }}
                    >
                      <span className="gradient-text">{mono(skill)}</span>
                    </span>
                    <span className="pr-1 text-[15px] font-medium" style={{ transform: "translateZ(16px)" }}>
                      {skill}
                    </span>
                  </div>
                </TiltCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
