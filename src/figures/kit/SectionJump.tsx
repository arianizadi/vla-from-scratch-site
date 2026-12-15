"use client";

import { useEffect, useRef } from "react";
import { useActiveSection } from "@/components/chapter/useActiveSection";
import { Glyph } from "@/components/ui/Glyph";

interface Item {
  id: string;
  title: string;
  number?: number;
}

/** One list of real fragment links for the gallery and the experiment notebook. */
export function SectionJump({ label, items }: { label: string; items: Item[] }) {
  const active = useActiveSection(items.map((item) => item.id));
  const current = items.find((item) => item.id === active);
  const menu = useRef<HTMLDetailsElement>(null);
  const sidebar = useRef<HTMLOListElement>(null);

  useEffect(() => {
    // Keep the current link in the sidebar's viewport without scrolling the page.
    const list = sidebar.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!link || !list || list.clientHeight === 0) return;
    const rect = link.getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    if (rect.bottom > bounds.bottom) list.scrollTop += rect.bottom - bounds.bottom;
    if (rect.top < bounds.top) list.scrollTop -= bounds.top - rect.top;
  }, [active]);

  useEffect(() => {
    const closeOutside = (event: Event) => {
      const panel = menu.current;
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) panel.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  const links = items.map((item) => (
    <li key={item.id}>
      <a
        href={`#${item.id}`}
        aria-current={item.id === active ? "location" : undefined}
        onClick={() => {
          if (menu.current) menu.current.open = false;
        }}
      >
        {item.number !== undefined ? <span className="jump-number">{item.number}</span> : null}
        {item.title}
      </a>
    </li>
  ));

  return (
    <nav className="section-jump" aria-label={label}>
      <p>{label}</p>
      <ol ref={sidebar}>{links}</ol>
      <details
        ref={menu}
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary>
          <Glyph name="menu" size={16} />
          {label}
          <span>{current?.title}</span>
          <Glyph name="chevron" size={16} />
        </summary>
        <ol>{links}</ol>
      </details>
    </nav>
  );
}
