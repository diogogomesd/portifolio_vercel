"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "#sobre",      num: "01", label: "Sobre" },
  { href: "#stack",      num: "02", label: "Stack" },
  { href: "#experiencia",num: "03", label: "Experiência" },
  { href: "#projetos",   num: "04", label: "Projetos" },
  { href: "#formacao",   num: "05", label: "Formação" },
  { href: "#contato",    num: "06", label: "Contato" },
];

export function Nav() {
  const { toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 border-b border-transparent transition-[border-color,background] duration-300 ${scrolled ? "nav-scrolled" : ""}`}
      style={{
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        background: "color-mix(in oklab, var(--bg) 78%, transparent)",
      }}
    >
      <div className="max-w-[1180px] mx-auto px-10 flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-[10px] font-medium tracking-[-0.01em] no-underline" style={{ color: "var(--fg)" }}>
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: "var(--accent)",
              boxShadow: "0 0 0 4px color-mix(in oklab, var(--accent) 22%, transparent)",
            }}
          />
          <span>
            <span className="text-sm">Diogo Gomes</span>
            <span className="text-xs ml-2" style={{ color: "var(--fg-muted)" }}>— QA Engineer</span>
          </span>
        </a>

        <div className="flex gap-1 items-center">
          {links.map(({ href, num, label }) => (
            <a
              key={href}
              href={href}
              className="hidden sm:block text-[13.5px] px-[14px] py-2 rounded-lg no-underline transition-[color,background] duration-200 hover:bg-[var(--bg-sunken)]"
              style={{ color: "var(--fg-muted)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--fg)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--fg-muted)")}
            >
              <span className="font-mono text-[11px] mr-[6px]" style={{ color: "var(--fg-soft)" }}>{num}</span>
              {label}
            </a>
          ))}

          <button
            onClick={toggle}
            aria-label="Alternar tema"
            title="Alternar tema"
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-[background,border-color] duration-200 hover:bg-[var(--bg-sunken)]"
            style={{ background: "transparent", border: "1px solid var(--line)", color: "var(--fg)" }}
          >
            {/* Sun */}
            <svg className="icon-sun w-4 h-4 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            {/* Moon */}
            <svg className="icon-moon w-4 h-4 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
