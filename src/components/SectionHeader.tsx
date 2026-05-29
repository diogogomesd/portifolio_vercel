import { Reveal } from "./Reveal";

interface Props {
  num: string;
  title: React.ReactNode;
  lede: string;
  light?: boolean;
}

export function SectionHeader({ num, title, lede, light }: Props) {
  return (
    <Reveal>
      <div
        className="sec-head-inner grid gap-[60px] mb-[60px] items-end"
        style={{ gridTemplateColumns: "1fr 2fr" }}
      >
        <div>
          <div
            className="font-mono text-[11.5px] tracking-[0.08em] uppercase flex items-center gap-3"
            style={{ color: light ? "color-mix(in oklab, currentColor 50%, transparent)" : "var(--fg-soft)" }}
          >
            <span className="inline-block w-6 h-px mr-3" style={{ background: light ? "color-mix(in oklab, currentColor 50%, transparent)" : "var(--fg-soft)", verticalAlign: "middle" }} />
            {num}
          </div>
          <h2
            className="font-sans font-normal leading-[1.02] tracking-[-0.025em] mt-[14px]"
            style={{ fontSize: "clamp(32px, 4.4vw, 52px)", color: light ? "inherit" : undefined }}
          >
            {title}
          </h2>
        </div>
        <p
          className="text-[17px] leading-[1.6] max-w-[580px] pb-1"
          style={{ color: light ? "color-mix(in oklab, currentColor 70%, transparent)" : "var(--fg-muted)" }}
        >
          {lede}
        </p>
      </div>
    </Reveal>
  );
}
