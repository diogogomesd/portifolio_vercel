import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const items = [
  { text: <>Atuação contínua em <span style={{ color: "var(--accent)", fontWeight: 500 }}>times ágeis Scrum</span>, com cerimônias, planejamento por sprint e foco em entrega incremental.</> },
  { text: <>Desenvolvimento e manutenção de <span style={{ color: "var(--accent)", fontWeight: 500 }}>automação de testes WEB, API e MOBILE</span> em múltiplos produtos da operação.</> },
  { text: <>Criação de cenários <span style={{ color: "var(--accent)", fontWeight: 500 }}>BDD</span> para validação de regras de negócio em linguagem ubíqua entre QA, devs e POs.</> },
  { text: <>Execução de testes manuais e automatizados com foco em <span style={{ color: "var(--accent)", fontWeight: 500 }}>qualidade contínua</span> ao longo do ciclo de vida do produto.</> },
  { text: <>Identificação, reporte e acompanhamento de <span style={{ color: "var(--accent)", fontWeight: 500 }}>bugs críticos</span> até a sua resolução em produção.</> },
  { text: <>Apoio na implementação de <span style={{ color: "var(--accent)", fontWeight: 500 }}>pipelines CI/CD</span> para execução automatizada de testes a cada build.</> },
  { text: <>Colaboração direta com desenvolvedores e Product Owners na <span style={{ color: "var(--accent)", fontWeight: 500 }}>melhoria contínua</span> dos processos de qualidade.</> },
];

const aside = ["Scrum", "BDD / Gherkin", "Selenium", "Cypress", "RestAssured", "Appium", "CI/CD", "API · Web · Mobile"];

export function Experience() {
  return (
    <section
      id="experiencia"
      className="section-pad py-[100px] relative"
      style={{ background: "var(--bg-sunken)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}
    >
      <div className="max-w-[1180px] mx-auto px-10 wrap-pad">
        <SectionHeader
          num="03 — Experiência"
          title={<>Onde já <span style={{ fontFamily: "Newsreader, serif", fontStyle: "italic", fontWeight: 300 }}>apliquei</span> o ofício</>}
          lede="Quase cinco anos dedicados a um cliente estratégico do setor financeiro, com automação multi-plataforma e cultura de qualidade contínua."
        />

        <Reveal>
          <article
            className="rounded-[6px] overflow-hidden"
            style={{ background: "var(--bg-elev)", border: "1px solid var(--line)" }}
          >
            {/* Header */}
            <header
              className="grid gap-6 items-center px-8 py-[26px]"
              style={{
                gridTemplateColumns: "auto 1fr auto",
                borderBottom: "1px solid var(--line)",
                background: "var(--bg)",
              }}
            >
              <div
                className="w-11 h-11 rounded-[6px] grid place-items-center font-mono font-medium text-base tracking-[-0.02em]"
                style={{ background: "var(--fg)", color: "var(--bg)" }}
              >
                Y
              </div>
              <div>
                <div className="text-[17px] font-medium tracking-[-0.01em]">QA Automation Engineer</div>
                <div className="font-mono text-[13px] mt-0.5" style={{ color: "var(--fg-muted)" }}>
                  Yaman Tecnologia{" "}
                  <span style={{ color: "var(--fg-soft)" }}>// alocado na Alelo</span>
                </div>
              </div>
              <div className="font-mono text-[12px] text-right" style={{ color: "var(--fg-muted)" }}>
                Jul 2021 — Fev 2026
                <br />
                <span className="inline-block mt-1 text-[11px]" style={{ color: "var(--accent)" }}>~ 4 anos e 7 meses</span>
              </div>
            </header>

            {/* Body */}
            <div className="exp-body-inner grid" style={{ gridTemplateColumns: "220px 1fr" }}>
              <aside
                className="exp-aside-border px-8 py-7"
                style={{ borderRight: "1px solid var(--line)", background: "var(--bg-sunken)" }}
              >
                <div className="font-mono text-[10.5px] uppercase tracking-[0.06em] mb-4" style={{ color: "var(--fg-soft)" }}>
                  Aplicado
                </div>
                <ul className="flex flex-col gap-2 list-none">
                  {aside.map((item) => (
                    <li key={item} className="font-mono text-[12px] flex gap-2 items-center" style={{ color: "var(--fg-muted)" }}>
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--accent)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>

              <div className="exp-list flex flex-col px-8 py-7">
                {items.map((item, i) => (
                  <div
                    key={i}
                    className="exp-item flex gap-4 py-[14px]"
                    style={i < items.length - 1 ? { borderBottom: "1px dashed var(--line-soft)" } : undefined}
                  >
                    <p className="text-[15.5px] leading-[1.55]" style={{ color: "var(--fg)" }}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
