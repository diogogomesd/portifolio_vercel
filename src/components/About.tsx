import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const stats = [
  { n: "4", sup: "+", label: "Anos em QA" },
  { n: "3",  sup: "",  label: "Frentes // Web · API · Mobile" },
  { n: "12", sup: "+", label: "Ferramentas dominadas" },
  { n: "∞",  sup: "",  label: "Melhoria contínua" },
];

export function About() {
  return (
    <section
      id="sobre"
      className="section-pad py-[100px] relative"
      style={{ background: "var(--bg-sunken)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}
    >
      <div className="max-w-[1180px] mx-auto px-10 wrap-pad">
        <SectionHeader
          num="01 — Sobre"
          title={<>Resumo <span style={{ fontFamily: "Newsreader, serif", fontStyle: "italic", fontWeight: 300 }}>profissional</span></>}
          lede="Engenheiro de QA orientado a métricas, com foco em estabilidade, cobertura automatizada e melhoria contínua de pipelines de qualidade."
        />

        <div className="about-grid-inner grid gap-[80px]" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <Reveal>
            <div>
              <p className="text-[18px] leading-[1.65]" style={{ color: "var(--fg)" }}>
                QA Automation Engineer com{" "}
                <span style={{ background: "linear-gradient(180deg, transparent 60%, color-mix(in oklab, var(--accent) 28%, transparent) 60%)", padding: "0 2px" }}>
                  mais de 4 anos
                </span>{" "}
                de experiência em testes manuais e automatizados, atuando em ambientes ágeis (Scrum) e focado em qualidade, estabilidade e melhoria contínua.
              </p>
              <p className="text-[18px] leading-[1.65] mt-5" style={{ color: "var(--fg)" }}>
                Especialista em automação de testes{" "}
                <span style={{ background: "linear-gradient(180deg, transparent 60%, color-mix(in oklab, var(--accent) 28%, transparent) 60%)", padding: "0 2px" }}>
                  WEB, API e MOBILE
                </span>{" "}
                usando Java, Selenium, Cypress, RestAssured, Appium, Robot Framework e JUnit/TestNG — com experiência sólida em ATDD, TDD, BDD, CI/CD, reports de BUGs e acompanhamento de métricas de qualidade.
              </p>
              <p className="text-[18px] leading-[1.65] mt-5" style={{ color: "var(--fg)" }}>
                Atuação consistente em colaboração com times multidisciplinares, identificação de falhas críticas e aumento da cobertura de testes automatizados.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div
              className="grid self-start"
              style={{
                gridTemplateColumns: "1fr 1fr",
                borderTop: "1px solid var(--line)",
                borderLeft: "1px solid var(--line)",
              }}
            >
              {stats.map(({ n, sup, label }) => (
                <div
                  key={label}
                  className="p-7"
                  style={{
                    borderRight: "1px solid var(--line)",
                    borderBottom: "1px solid var(--line)",
                    background: "var(--bg-elev)",
                  }}
                >
                  <div
                    className="font-sans font-normal leading-none tracking-[-0.035em]"
                    style={{ fontSize: 44, color: "var(--fg)" }}
                  >
                    {n}
                    {sup && <span className="text-[22px]" style={{ color: "var(--fg-muted)", fontWeight: 400 }}>{sup}</span>}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.06em] mt-[14px]" style={{ color: "var(--fg-muted)" }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
