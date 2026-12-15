"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Glyph } from "@/components/ui/Glyph";

/** Keep KaTeX and its MathML on the server. Highlight only equations that actually need to scroll. */
export function Formula({ children, label }: { children: ReactNode; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const measure = () => setWide(node.scrollWidth > node.clientWidth + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    for (const expression of node.children) observer.observe(expression);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={box}
        className="math-formula"
        role={wide ? "region" : undefined}
        aria-label={wide ? label : undefined}
        tabIndex={wide ? 0 : undefined}
      >
        {children}
      </div>
      {wide ? (
        <p className="math-scroll-hint">
          <Glyph name="arrow-left" size={15} /> Scroll sideways for the full formula <Glyph name="arrow-right" size={15} />
        </p>
      ) : null}
    </>
  );
}
