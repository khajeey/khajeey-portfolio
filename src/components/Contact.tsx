"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { Mail, Telegram, Github, Phone, ArrowUpRight, Spark } from "./Icons";
import Reveal from "./ui/Reveal";

const channels = [
  { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
  { icon: Telegram, label: "Telegram", value: site.contact.telegramHandle, href: site.contact.telegram },
  { icon: Github, label: "GitHub", value: site.contact.githubHandle, href: site.contact.github },
  { icon: Phone, label: "Phone", value: site.contact.phone, href: site.contact.phoneHref },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`New project enquiry from ${name || "your site"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] glass-strong p-8 sm:p-12 lg:p-16">
          <div className="glow-orb" style={{ width: 360, height: 360, top: "-120px", right: "-80px", background: "radial-gradient(circle, rgba(160,107,255,0.5), transparent 62%)" }} />
          <div className="glow-orb" style={{ width: 320, height: 320, bottom: "-140px", left: "-60px", background: "radial-gradient(circle, rgba(47,230,255,0.4), transparent 62%)" }} />

          <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Reveal><span className="eyebrow">Contact</span></Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title mt-5 max-w-[440px]">
                  Let&apos;s build something <span className="gradient-text">amazing together.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="lead mt-5 max-w-[400px]">
                  Have a website, Telegram bot, or Mini App in mind? Tell me about it — I usually reply within a day.
                </p>
              </Reveal>

              <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {channels.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <Reveal key={c.label} delay={0.2 + i * 0.06}>
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="group flex items-center gap-3.5 rounded-2xl border border-[color:var(--line)] bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--line-2)] hover:bg-white/[0.05]"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl glass" style={{ color: "#bfeaff" }}>
                          <Icon width={18} height={18} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-[color:var(--faint)]">{c.label}</span>
                          <span className="block truncate text-sm font-medium">{c.value}</span>
                        </span>
                        <ArrowUpRight width={15} height={15} className="ml-auto text-[color:var(--faint)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <Reveal delay={0.2}>
              {sent ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-[color:var(--line)] bg-white/[0.02] p-8 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl glass-strong" style={{ color: "#bfeaff" }}>
                    <Spark width={26} height={26} />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold">Message ready to send</h3>
                  <p className="mt-3 max-w-[300px] text-[15px] text-[color:var(--muted)]">
                    Your email client should have opened. If not, reach me directly at{" "}
                    <a className="gradient-text font-medium" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
                  </p>
                  <button onClick={() => setSent(false)} className="btn btn-ghost mt-7" style={{ fontSize: 14 }}>
                    Write another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-2xl border border-[color:var(--line)] bg-white/[0.02] p-6 sm:p-7">
                  <Field label="Your name">
                    <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Cooper" className="cf-input" />
                  </Field>
                  <Field label="Email">
                    <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@company.com" className="cf-input" />
                  </Field>
                  <Field label="What are we building?">
                    <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="A Telegram mini app for my store…" className="cf-input resize-none" />
                  </Field>
                  <button type="submit" className="btn btn-primary mt-1 justify-center">
                    Send message <ArrowUpRight width={16} height={16} />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium tracking-wide text-[color:var(--faint)]" style={{ fontFamily: "var(--font-mono)" }}>{label}</span>
      {children}
    </label>
  );
}
