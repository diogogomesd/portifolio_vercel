"use client";

import { useEffect, useState } from "react";

export function Footer() {
  const [buildDate, setBuildDate] = useState("");

  useEffect(() => {
    setBuildDate(
      new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })
    );
  }, []);

  return (
    <footer
      className="pb-10 pt-8"
      style={{
        background: "var(--fg)",
        color: "var(--bg)",
        borderTop: "1px solid color-mix(in oklab, currentColor 18%, transparent)",
      }}
    >
      <style>{`[data-theme="dark"] footer { background: var(--bg-elev); color: var(--fg); }`}</style>
      <div className="max-w-[1180px] mx-auto px-10 flex justify-between items-center font-mono text-[11.5px]"
        style={{ color: "color-mix(in oklab, currentColor 55%, transparent)" }}
      >
        <div>© 2026 Diogo Gomes dos Santos</div>
        <div>Cuiabá MT · Last build {buildDate}</div>
      </div>
    </footer>
  );
}
