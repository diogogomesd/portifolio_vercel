"use client";

import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const ArrowIcon = () => (
  <svg
    className="cta-arr absolute top-8 right-8 w-5 h-5 transition-transform duration-[250ms]"
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

const ctas = [
  { label: "// Telefone",  val: "+55 (65) 98447-6657",         href: "tel:+5565984476657",                                          mono: true },
  { label: "// LinkedIn",  val: "/diogo-gomes-dos-santos",      href: "https://linkedin.com/in/diogo-gomes-dos-santos-097915104",    mono: true },
  { label: "// GitHub",    val: "github.com/diogogomesd",       href: "https://github.com/diogogomesd",                             mono: true },
  { label: "// Email",     val: "diogogomes467@gmail.com",      href: "mailto:diogogomes467@gmail.com",                             mono: true },
];

export function Contact() {
  return (
    <section
      id="contato"
      className="section-pad py-[100px] relative"
      style={{ background: "var(--fg)", color: "var(--bg)", borderTop: "1px solid var(--line)" }}
    >
      <style>{`
        [data-theme="dark"] #contato {
          background: var(--bg-elev);
          color: var(--fg);
        }
      `}</style>

      <div className="max-w-[1180px] mx-auto px-10 wrap-pad">
        <SectionHeader
          num="06 — Contato"
          title={<>Vamos <span style={{ fontFamily: "Newsreader, serif", fontStyle: "italic", fontWeight: 300 }}>conversar</span> sobre o próximo projeto.</>}
          lede="Aberto a oportunidades remotas em QA Automation, consultoria pontual em automação de testes ou squads de qualidade."
          light
        />

        <Reveal>
          <div
            className="cta-grid-inner grid mt-5"
            style={{
              gridTemplateColumns: "1fr 1fr",
              borderTop: "1px solid color-mix(in oklab, currentColor 18%, transparent)",
              borderLeft: "1px solid color-mix(in oklab, currentColor 18%, transparent)",
            }}
          >
            {ctas.map(({ label, val, href }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="cta relative flex flex-col justify-between no-underline transition-colors duration-200 min-h-[180px] px-8 py-8"
                style={{
                  color: "inherit",
                  borderRight: "1px solid color-mix(in oklab, currentColor 18%, transparent)",
                  borderBottom: "1px solid color-mix(in oklab, currentColor 18%, transparent)",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "color-mix(in oklab, currentColor 6%, transparent)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <ArrowIcon />
                <div
                  className="font-mono text-[11px] uppercase tracking-[0.06em]"
                  style={{ color: "color-mix(in oklab, currentColor 55%, transparent)" }}
                >
                  {label}
                </div>
                <div
                  className="font-mono text-[22px] tracking-[-0.015em] mt-auto pt-10 break-all"
                >
                  {val}
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
