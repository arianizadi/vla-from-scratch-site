"use client";

import { useState } from "react";
import { Bar, Choices, Slider } from "./controls";

export function Rotation() {
  const [m, setPlace] = useState(3);
  const x = Math.cos(m);
  const y = Math.sin(m);
  return (
    <>
      <p className="demo-question">How does a word carry its position?</p>
      <svg className="demo-diagram" viewBox="0 0 340 170" aria-hidden="true">
        <g transform="translate(170 85)">
          <circle r="68" fill="var(--surface)" stroke="var(--border-strong)" />
          <path d="M-78 0H78M0 -78V78" stroke="var(--border-strong)" />
          <path d={`M0 0H${x * 68}V${-y * 68}`} fill="none" stroke="var(--action)" strokeDasharray="4 2" strokeWidth="2.5" />
          {Array.from({ length: 7 }, (_, i) => (
            <circle key={i} cx={68 * Math.cos(i)} cy={-68 * Math.sin(i)} r="3" fill="var(--text-muted)" />
          ))}
          <path transform={`rotate(${(-m * 180) / Math.PI})`} fill="var(--accent)" d="M0 -2H56V-7L70 0L56 7V2H0Z" />
          <circle r="4" fill="var(--accent)" />
          <text x="90" y="5" fontSize="14" fill="var(--text-muted)">
            (1, 0)
          </text>
        </g>
      </svg>
      <Slider label="Word position" value={m} min={0} max={6} change={setPlace} />
      <p className="demo-result" aria-live="polite">
        ({x.toFixed(2)}, {y.toFixed(2)})
      </p>
      <p className="demo-note">
        Start pointing right. Each place turns the arrow one radian, about 57°. The first number measures across and the second
        measures up.
      </p>
    </>
  );
}

export function Temperature() {
  const [t, setT] = useState(1);
  const weights = [2, 1, 0, -1].map((score) => Math.exp(score / t));
  const total = weights.reduce((a, b) => a + b);
  return (
    <>
      <p className="demo-question">Which word might follow “pick up the”?</p>
      <Slider label="Temperature" value={t} min={0.25} max={2} step={0.25} change={setT} />
      {["red", "green", "blue", "small"].map((word, i) => (
        <Bar
          key={word}
          label={word}
          value={((100 * weights[i]) / total).toFixed(1) + "%"}
          share={weights[i] / total}
          tone={i ? "vision" : "accent"}
        />
      ))}
      <p className="demo-result" aria-live="polite">
        Chance of “red” ≈ {weights[0].toFixed(2)} ÷ {total.toFixed(2)} ≈ {((100 * weights[0]) / total).toFixed(1)}%
      </p>
      <p className="demo-note">
        The four example scores stay at 2, 1, 0 and −1. Turn the temperature up to spread the chances more evenly.
      </p>
    </>
  );
}

export function Matching() {
  const [other, choose] = useState(0);
  return (
    <>
      <p className="demo-question">Which caption points the same way as the picture?</p>
      <Choices labels={["Caption (2, 4)", "Caption (2, −1)"]} selected={other} change={choose} />
      <svg className="demo-diagram" viewBox="0 0 300 174" aria-hidden="true">
        <g transform="translate(98 120)" strokeLinecap="round">
          <path d="M-30 0H150M0 -112V46" fill="none" stroke="var(--border-strong)" />
          <path
            d={other ? "M0 0l50 25m-12 0h12l-6 -11" : "M0 0l50 -100m0 12v-12l-11 6"}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="4"
          />
          <path d="M0 0l25 -50m0 12v-12l-11 6" fill="none" stroke="var(--vision)" strokeWidth="5" />
          <text x="36" y="-44" fill="var(--vision)" fontSize="14">
            Picture
          </text>
          <text x="60" y={other ? 31 : -94} fill="var(--accent)" fontSize="14">
            Caption
          </text>
        </g>
      </svg>
      <p className="demo-result" aria-live="polite">
        {other ? "(1 × 2 + 2 × −1) ÷ 5 = 0" : "(1 × 2 + 2 × 4) ÷ 10 = 1"}
      </p>
      <p className="demo-note">
        Divide the match by the product of the arrow lengths.{" "}
        {other
          ? "These arrows form a right angle, so the score falls to zero."
          : "These arrows point in the same direction. The shorter arrow scores a perfect match."}
      </p>
    </>
  );
}

export function Projector() {
  const [second, setSecond] = useState(2);
  return (
    <>
      <p className="demo-question">How can two picture numbers fill three word slots?</p>
      <Slider label="Second picture number" value={second} min={0} max={5} change={setSecond} />
      {[1, second, 1 + second].map((value, i) => (
        <Bar
          key={i}
          label={["Keep 1", "Keep " + second, "Add both"][i]}
          value={value}
          share={value / 6}
          tone={i === 2 ? "accent" : "vision"}
        />
      ))}
      <p className="demo-result" aria-live="polite">
        (1, {second}) → (1, {second}, {1 + second})
      </p>
      <p className="demo-note">
        Each row of the table makes one output. In the last row, both weights are 1, so both input numbers count.
      </p>
    </>
  );
}

export function CaptionGrade() {
  const [p, setP] = useState(0.2);
  const losses = [0.9, 0.9, p].map((v) => -Math.log(v));
  return (
    <>
      <p className="demo-question">Which word contributes most to the error?</p>
      <Slider label="Chance given to “cube”" value={p} min={0.05} max={1} step={0.05} change={setP} />
      {["a", "red", "cube"].map((word, i) => (
        <Bar
          key={i}
          label={word}
          share={losses[i] / 3}
          value={Math.abs(losses[i]).toFixed(2)}
          tone={i === 2 ? "action" : "accent"}
        />
      ))}
      <p className="demo-result" aria-live="polite">
        Mean penalty ≈ {(losses.reduce((a, b) => a + b) / 3).toFixed(2)}
      </p>
      <p className="demo-note">
        The first two words each have a 90% chance. Give the right object name a higher chance and watch its penalty shrink.
      </p>
    </>
  );
}
