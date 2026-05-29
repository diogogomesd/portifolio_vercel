"use client";

import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

interface StackCat {
  name: string;
  idx: string;
  chips: { label: React.ReactNode; primary?: boolean }[];
}

const categories: StackCat[] = [
  {
    name: "Testes & Qualidade", idx: "// 01",
    chips: [
      { label: "Test Automation", primary: true },
      { label: "Funcionais" }, { label: "Regressivos" },
      { label: "Exploratórios" }, { label: "Não funcionais" },
      { label: "BDD" }, { label: "Gherkin / Cucumber" },
    ],
  },
  {
    name: "Automação", idx: "// 02",
    chips: [
      { label: "Selenium WebDriver", primary: true },
      { label: "Cypress", primary: true },
      { label: "RestAssured" }, { label: "Appium" }, { label: "Robot Framework" },
    ],
  },
  {
    name: "Linguagens", idx: "// 03",
    chips: [
      { label: "Java", primary: true },
      { label: "JavaScript / Node.js" }, { label: "Python" }, { label: "PHP" },
    ],
  },
  {
    name: "DevOps & Ferramentas", idx: "// 04",
    chips: [
      { label: "Git" }, { label: "CI/CD", primary: true },
      { label: "Postman" }, { label: "Insomnia" },
      { label: <span>AWS <span style={{ opacity: 0.6 }}>fundamentos</span></span> },
    ],
  },
  {
    name: "Banco de Dados", idx: "// 05",
    chips: [{ label: "MySQL" }, { label: "PostgreSQL" }, { label: "Oracle" }, { label: "SQL" }],
  },
  {
    name: "Frontend", idx: "// 06",
    chips: [{ label: "HTML5" }, { label: "CSS3" }, { label: "ReactJS" }],
  },
];

export function Stack() {
  return (
    <section id="stack" className="section-pad py-[100px] relative">
      <div className="max-w-[1180px] mx-auto px-10 wrap-pad">
        <SectionHeader
          num="02 — Stack"
          title={<>Ferramentas <span style={{ fontFamily: "Newsreader, serif", fontStyle: "italic", fontWeight: 300 }}>do ofício</span></>}
          lede="Da automação E2E à inspeção de bancos de dados — o ferramental que mantenho afiado para entregar releases confiáveis."
        />

        <Reveal>
          <div
            className="grid"
            style={{
              gridTemplateColumns: "repeat(12, 1fr)",
              borderTop: "1px solid var(--line)",
              borderLeft: "1px solid var(--line)",
            }}
          >
            {categories.map((cat) => (
              <div
                key={cat.idx}
                className="stack-cat p-8 transition-colors duration-[250ms]"
                style={{
                  gridColumn: "span 6",
                  borderRight: "1px solid var(--line)",
                  borderBottom: "1px solid var(--line)",
                  background: "var(--bg-elev)",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-sunken)")}
                onMouseLeave={e => (e.currentTarget.style.background = "var(--bg-elev)")}
              >
                <div className="flex items-baseline justify-between mb-[22px]">
                  <span className="text-[13px] font-medium tracking-[-0.005em]">{cat.name}</span>
                  <span className="font-mono text-[10.5px]" style={{ color: "var(--fg-soft)" }}>{cat.idx}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.chips.map((chip, i) => (
                    <span
                      key={i}
                      className={`chip font-mono text-[12px] px-[11px] py-[6px] rounded-[4px] transition-all duration-200 cursor-default ${chip.primary ? "chip-primary" : ""}`}
                      style={
                        chip.primary
                          ? { background: "var(--accent)", color: "var(--accent-fg)", border: "1px solid var(--accent)" }
                          : { background: "var(--bg-sunken)", border: "1px solid var(--line)", color: "var(--fg)" }
                      }
                    >
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
