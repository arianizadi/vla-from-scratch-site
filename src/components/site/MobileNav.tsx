"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Glyph } from "@/components/ui/Glyph";

export function MobileNav({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const node = menu.current;
    if (!node) return;
    function dismiss(event: Event) {
      if (node?.open && !node.contains(event.target as Node)) node.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (!node?.open || event.key !== "Escape") return;
      node.open = false;
      node.querySelector("summary")?.focus();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <details ref={menu} className="mobile-nav" onClick={(event) => {
      if ((event.target as Element).closest("a")) event.currentTarget.open = false;
    }}>
      <summary aria-label="Site menu">
        <Glyph name="menu" size={21} />
        <Glyph name="close" size={19} />
      </summary>
      <nav aria-label="Site">{children}</nav>
    </details>
  );
}
