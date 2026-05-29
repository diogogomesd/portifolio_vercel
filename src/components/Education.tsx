import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const languages = [
  { name: "Português", level: "Nativo",                bars: 5 },
  { name: "Inglês",    level: "Intermediário · técnico", bars: 3 },
];

export function Education() {
  return (
    <section id="formacao" className="section-pad py-[100px] relative">
      <div className="max-w-[1180px] mx-auto px-10 wrap-pad">
        <SectionHeader
          num="05 — Formação & Idiomas"
          title={<>Base <span style={{ fontFamily: "Newsreader, serif", fontStyle: "italic", fontWeight: 300 }}>acadêmica</span></>}
          lede="Sólida formação em Ciência da Computação somada à comunicação técnica em dois idiomas."
        />

        <div className="two-col-inner grid gap-[80px]" style={{ gridTemplateColumns: "1.3fr 1fr" }}>
          <Reveal>
            <div
              className="p-8 rounded-[6px]"
              style={{ background: "var(--bg-elev)", border: "1px solid var(--line)" }}
            >
              <div className="text-[22px] font-medium tracking-[-0.015em]">
                Bacharel em{" "}
                <span style={{ fontFamily: "Newsreader, serif", fontStyle: "italic", fontWeight: 300 }}>Ciência da Computação</span>
              </div>
              <div className="font-mono text-[13px] mt-2" style={{ color: "var(--fg-muted)" }}>
                UNIC — Universidade de Cuiabá
              </div>
              <div
                className="font-mono text-[12px] mt-[18px] pt-[18px]"
                style={{ color: "var(--fg-soft)", borderTop: "1px solid var(--line)" }}
              >
                CONCLUSÃO — 2018
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex flex-col gap-[18px]">
              {languages.map(({ name, level, bars }) => (
                <div
                  key={name}
                  className="grid gap-5 items-center px-6 py-[18px] rounded-[6px]"
                  style={{
                    gridTemplateColumns: "1fr auto",
                    background: "var(--bg-elev)",
                    border: "1px solid var(--line)",
                  }}
                >
                  <div>
                    <div className="text-base font-medium">{name}</div>
                    <div className="flex gap-[3px] mt-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="w-[14px] h-1 rounded-[1px]"
                          style={{ background: i < bars ? "var(--accent)" : "var(--line)" }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="font-mono text-[12px]" style={{ color: "var(--fg-muted)" }}>{level}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
