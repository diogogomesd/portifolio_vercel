import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const projects = [
  {
    name: "Hexorium",
    tagline: "Automação comercial dedicada para marcenarias",
    description:
      "Sistema completo de gestão para marcenarias — controle de orçamentos, pedidos, produção e clientes em uma plataforma web moderna. GitHub privado.",
    url: "https://hexorium-web-production.up.railway.app/",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    status: "live",
  },
];

const ExternalIcon = () => (
  <svg
    className="cta-arr w-4 h-4 transition-transform duration-[250ms]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export function Projects() {
  return (
    <section id="projetos" className="section-pad py-[100px] relative">
      <div className="max-w-[1180px] mx-auto px-10 wrap-pad">
        <SectionHeader
          num="04 — Projetos"
          title={
            <>
              Software{" "}
              <span
                style={{
                  fontFamily: "Newsreader, serif",
                  fontStyle: "italic",
                  fontWeight: 300,
                }}
              >
                desenvolvido
              </span>
            </>
          }
          lede="Produtos reais construídos do zero — da arquitetura ao deploy."
        />

        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <Reveal key={project.name}>
              <article
                className="rounded-[6px] overflow-hidden"
                style={{ background: "var(--bg-elev)", border: "1px solid var(--line)" }}
              >
                {/* Header */}
                <div
                  className="flex items-center justify-between gap-6 px-8 py-[26px]"
                  style={{ borderBottom: "1px solid var(--line)", background: "var(--bg)" }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-[6px] grid place-items-center font-mono font-medium text-base tracking-[-0.02em] flex-shrink-0"
                      style={{ background: "var(--fg)", color: "var(--bg)" }}
                    >
                      {project.name[0]}
                    </div>
                    <div>
                      <div className="text-[17px] font-medium tracking-[-0.01em]">
                        {project.name}
                      </div>
                      <div className="font-mono text-[13px] mt-0.5" style={{ color: "var(--fg-muted)" }}>
                        {project.tagline}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    {project.status === "live" && (
                      <span
                        className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] uppercase px-3 py-[5px] rounded-full"
                        style={{ border: "1px solid var(--line)", background: "var(--bg-elev)", color: "var(--fg-muted)" }}
                      >
                        <span
                          className="live-dot w-[5px] h-[5px] rounded-full flex-shrink-0"
                          style={{ background: "var(--accent)" }}
                        />
                        Live
                      </span>
                    )}
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-[12px] px-4 py-2 rounded-[6px] no-underline transition-all duration-200 hover:-translate-y-px"
                      style={{
                        background: "var(--accent)",
                        color: "var(--accent-fg)",
                        border: "1px solid var(--accent)",
                      }}
                    >
                      Ver projeto
                      <ExternalIcon />
                    </a>
                  </div>
                </div>

                {/* Body */}
                <div className="grid" style={{ gridTemplateColumns: "220px 1fr" }}>
                  {/* Stack */}
                  <div
                    className="px-8 py-7"
                    style={{ borderRight: "1px solid var(--line)", background: "var(--bg-sunken)" }}
                  >
                    <div
                      className="font-mono text-[10.5px] uppercase tracking-[0.06em] mb-4"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      Stack
                    </div>
                    <div className="flex flex-col gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[12px] flex gap-2 items-center"
                          style={{ color: "var(--fg-muted)" }}
                        >
                          <span
                            className="w-1 h-1 rounded-full flex-shrink-0"
                            style={{ background: "var(--accent)" }}
                          />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="px-8 py-7 flex flex-col justify-between gap-6">
                    <p className="text-[15.5px] leading-[1.65]" style={{ color: "var(--fg)" }}>
                      {project.description}
                    </p>
                    <div
                      className="font-mono text-[11px] flex items-center gap-2"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      Repositório privado
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
