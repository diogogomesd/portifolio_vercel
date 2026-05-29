"use client";

import Image from "next/image";

export function Hero() {
  return (
    <section className="hero-pad section-pad py-[90px] pb-[70px] relative" id="top">
      <div className="max-w-[1180px] mx-auto px-10 wrap-pad">
        <div className="hero-grid grid gap-[80px] items-center" style={{ gridTemplateColumns: "1.6fr 1fr" }}>

          {/* Left */}
          <div>
            <span
              className="inline-flex items-center gap-[10px] font-mono text-[11.5px] tracking-[0.04em] uppercase px-3 py-[6px] rounded-full"
              style={{ color: "var(--fg-muted)", border: "1px solid var(--line)", background: "var(--bg-elev)" }}
            >
              <span className="live-dot w-[6px] h-[6px] rounded-full" style={{ background: "var(--accent)" }} />
              Disponível para projetos remotos
            </span>

            <h1
              className="font-sans font-medium leading-[0.96] tracking-[-0.035em] mt-7 mb-6"
              style={{ fontSize: "clamp(48px, 7vw, 92px)" }}
            >
              Qualidade de software,<br />
              <span style={{ fontFamily: "Newsreader, Georgia, serif", fontStyle: "italic", fontWeight: 300, letterSpacing: "-0.02em" }}>testada</span>{" "}
              <span style={{ color: "var(--accent)" }}>·</span> automatizada{" "}
              <span style={{ color: "var(--accent)" }}>·</span> contínua.
            </h1>

            <p className="text-[19px] leading-[1.5] mb-9 max-w-[540px]" style={{ color: "var(--fg-muted)" }}>
              Sou <strong style={{ color: "var(--fg)", fontWeight: 500 }}>Diogo Gomes</strong>, QA Automation Engineer com mais de{" "}
              <strong style={{ color: "var(--fg)", fontWeight: 500 }}>4 anos</strong> entregando confiança em ambientes ágeis —
              automação <strong style={{ color: "var(--fg)", fontWeight: 500 }}>Web, API e Mobile</strong> em Java, Selenium, Cypress, RestAssured e Appium.
            </p>

            <div
              className="flex flex-wrap gap-7 font-mono text-xs pt-7"
              style={{ color: "var(--fg-muted)", borderTop: "1px solid var(--line)" }}
            >
              {[
                { label: "Localização",    val: "Cuiabá, MT — Remoto" },
                { label: "Stack principal", val: "Java · Cypress · Selenium" },
                { label: "Metodologia",    val: "Scrum · BDD · CI/CD" },
              ].map(({ label, val }) => (
                <div key={label}>
                  <span className="block text-[10.5px] tracking-[0.06em] uppercase mb-1" style={{ color: "var(--fg-soft)" }}>{label}</span>
                  <span className="text-[13px]" style={{ color: "var(--fg)" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Portrait */}
          <div className="portrait-stack portrait-max relative justify-self-end w-full max-w-[360px]" style={{ aspectRatio: "4/5" }}>
            {/* Corner accent */}
            <span
              className="portrait-corner absolute z-[3]"
              style={{
                top: -14, right: -14,
                width: 60, height: 60,
                borderTop: "1px solid var(--accent)",
                borderRight: "1px solid var(--accent)",
                transformOrigin: "top right",
              }}
            />

            {/* Frame */}
            <div
              className="portrait-frame absolute inset-0 rounded-[4px] overflow-hidden z-[1]"
              style={{ background: "var(--bg-sunken)", border: "1px solid var(--line)" }}
            >
              <Image
                src="/diogo.png"
                alt="Diogo Gomes dos Santos"
                fill
                sizes="(max-width: 880px) 260px, 360px"
                className="portrait-img object-cover"
                style={{ imageRendering: "-webkit-optimize-contrast" } as React.CSSProperties}
                priority
              />
            </div>

            {/* Tag */}
            <div
              className="absolute z-[3] flex items-center gap-2 font-mono text-[11px] rounded-[4px] px-[14px] py-[10px]"
              style={{
                bottom: -14, left: -14,
                background: "var(--bg-elev)",
                border: "1px solid var(--line)",
                color: "var(--fg)",
                boxShadow: "0 4px 14px rgba(0,0,0,0.04)",
              }}
            >
              <span className="w-[6px] h-[6px] rounded-full flex-shrink-0" style={{ background: "var(--accent)" }} />
              QA · desde 2021
            </div>

            {/* Ticks */}
            <div
              className="ticks-hide absolute font-mono text-[10px] tracking-[0.08em]"
              style={{
                bottom: 14, right: -54,
                color: "var(--fg-soft)",
                writingMode: "vertical-rl",
              }}
            >
              DGS — 2026 · CUIABÁ MT
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
