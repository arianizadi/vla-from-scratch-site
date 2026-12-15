"use client";

import { useState, type ReactNode } from "react";
import { Glyph } from "@/components/ui/Glyph";

/** Reveal one line at a time while keeping the previous arithmetic in view. */
export function WorkedExample({ steps }: { steps: ReactNode[] }) {
  const [count, setCount] = useState(1);
  const done = count === steps.length;
  return (
    <section className="math-example" aria-label="A worked example">
      <div className="math-example-head">
        <p className="math-label">A worked example</p>
        {steps.length > 1 ? (
          <button type="button" onClick={() => setCount(done ? 1 : steps.length)}>
            {done ? "Start again" : "Show all steps"}
          </button>
        ) : null}
      </div>
      <ol className="math-steps" aria-live="polite" aria-relevant="additions text">
        {steps.map((step, index) => (
          <li key={index} data-upcoming={index >= count ? "" : undefined} aria-current={index === count - 1 ? "step" : undefined}>
            {step}
          </li>
        ))}
      </ol>
      {steps.length > 1 ? (
        <div className="math-step-controls">
          <button type="button" disabled={count === 1} onClick={() => setCount(count - 1)} aria-label="Previous step">
            <Glyph name="arrow-left" size={18} />
          </button>
          <span>
            Step {count} of {steps.length}
          </span>
          <button type="button" onClick={() => setCount(done ? 1 : count + 1)}>
            {done ? "Replay" : "Next step"} <Glyph name={done ? "replay" : "arrow-right"} size={16} />
          </button>
        </div>
      ) : null}
    </section>
  );
}
