import { site } from "@/lib/site";
import { Github, Telegram, Phone, Mail, ArrowUpRight } from "./Icons";

const socials = [
  { icon: Telegram, href: site.contact.telegram },
  { icon: Github, href: site.contact.github },
  { icon: Phone, href: site.contact.phoneHref },
  { icon: Mail, href: `mailto:${site.contact.email}` },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[color:var(--line)] py-12">
      <div className="container-x">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg text-sm font-semibold" style={{ background: "var(--grad-3)", color: "#060608", fontFamily: "var(--font-display)" }}>
              K
            </span>
            <div>
              <div className="text-sm font-semibold">Khajeey</div>
              <div className="text-xs text-[color:var(--faint)]">{site.location}</div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {site.nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-[color:var(--muted)] transition-colors hover:text-[color:var(--ink)]">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {socials.map((s, i) => {
              const Icon = s.icon;
              return (
                <a
                  key={i}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full glass text-[color:var(--muted)] transition-all duration-300 hover:-translate-y-0.5 hover:text-[color:var(--ink)]"
                >
                  <Icon width={17} height={17} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 hairline" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-[color:var(--faint)]">© {new Date().getFullYear()} Khajeey. Designed & built with care.</p>
          <a href="#top" className="group flex items-center gap-2 text-xs text-[color:var(--muted)] transition-colors hover:text-[color:var(--ink)]">
            Back to top
            <span className="grid h-6 w-6 place-items-center rounded-full glass transition-transform group-hover:-translate-y-0.5">
              <ArrowUpRight width={12} height={12} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
