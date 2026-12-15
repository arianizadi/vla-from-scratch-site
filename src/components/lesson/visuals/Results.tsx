"use client";

import { useState } from "react";
import { Bar, Choices, Slider } from "./controls";

export function Lifts() {
  const [lifts, setLifts] = useState(8);
  return (
    <>
      <p className="demo-question">How much is one more lift worth?</p>
      <svg viewBox="0 0 310 116" className="demo-diagram" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => {
          const ok = i < lifts;
          return (
            <g key={i} transform={`translate(${(i % 5) * 62 + 31} ${Math.floor(i / 5) * 58 + 4})`}>
              <rect x="-27" width="54" height="50" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <path d="M-20 43H20" stroke="var(--border-strong)" strokeWidth="1.5" />
              <g transform={ok ? "translate(-4 4)" : "translate(-11 7)"}>
                <path d="M0 0V6M-12 20V7H12V20" fill="none" stroke="var(--text-muted)" strokeWidth="4" strokeLinejoin="round" />
              </g>
              <g transform={ok ? "translate(-4 16)" : "translate(11 26)"}>
                <path fill="#db3a24" d="M-9 2H6V17H-9Z" />
                <path fill="#ff8065" d="M-9 2L-5 -1H9L6 2Z" />
                <path fill="#9c2a18" d="M6 2L9 -1V14L6 17Z" />
              </g>
              <path
                d={ok ? "M13 9l3 3 6-7" : "M14 5l7 7m-7 0 7-7"}
                fill="none"
                stroke={ok ? "var(--success)" : "var(--failure)"}
                strokeLinecap="round"
                strokeWidth="2.4"
              />
            </g>
          );
        })}
      </svg>
      <Slider label="Successful lifts" value={lifts} min={0} max={10} unit=" of 10" change={setLifts} />
      <p className="demo-result" aria-live="polite">
        {lifts} ÷ 10 = {(lifts / 10).toFixed(1)} = {lifts * 10}%
      </p>
      <p className="demo-note">
        {10 - lifts} {lifts === 9 ? "miss" : "misses"}. Each cube the gripper lifts adds ten percentage points to the score.
      </p>
    </>
  );
}

export function Precision({ later = false }: { later?: boolean }) {
  const [scale, setScale] = useState(0);
  const rate = later ? 0.93 : 0.74;
  const n = (later ? 100 : 50) * 4 ** scale;
  const margin = (later ? 1.96 : 2) * Math.sqrt((rate * (1 - rate)) / n);
  const lo = Math.round((rate - margin) * 100);
  const hi = Math.round((rate + margin) * 100);
  return (
    <>
      <p className="demo-question">What if we keep the same score and test more tables?</p>
      <Choices labels={[1, 4, 16].map((v) => (later ? 100 : 50) * v + " tries")} selected={scale} change={setScale} />
      <svg className="demo-diagram" viewBox="0 0 320 100" aria-hidden="true">
        {[50, 60, 70, 80, 90, 100].map((tick) => (
          <g key={tick} transform={`translate(${24 + (tick - 50) * 5.4} 0)`}>
            <path d="M0 30V69" stroke="var(--border)" />
            <text y="88" textAnchor="middle" fontSize="13" fill="var(--text-muted)">
              {tick}%
            </text>
          </g>
        ))}
        <path d="M24 50H294" stroke="var(--border-strong)" />
        <g transform={`translate(${24 + (rate - 0.5) * 540} 0)`}>
          <rect x={-margin * 540} y="43" width={1080 * margin} height="14" rx="7" fill="var(--accent)" opacity="0.4" />
          <circle cy="50" r="6" fill="var(--accent)" />
          <text y="23" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--accent)">
            {rate * 100}%
          </text>
        </g>
      </svg>
      <p className="demo-result" aria-live="polite">
        {Math.round(n * rate)} lifts in {n} tries · about {lo}% to {hi}%
      </p>
      <p className="demo-note">
        The dot marks the score. The band shows a rough range for the underlying rate. Four times as many independent tries
        halve the margin.
      </p>
    </>
  );
}

export function AverageLoss() {
  const [easy, setEasy] = useState(65);
  const a = (easy * 0.05 ** 2 + 0.5 ** 2) / (easy + 1);
  return (
    <>
      <p className="demo-question">Can one bad move hide in the average?</p>
      <Slider label="Easy moves after the first" min={0} max={65} value={easy} change={setEasy} />
      <Bar label="A · wrong object" value={a.toFixed(4)} share={a / 0.25} tone="action" />
      <Bar label="B · right object" value="0.0100" share={0.01 / 0.25} tone="vision" />
      <p className="demo-result" aria-live="polite">
        A → (0.25 + {easy} × 0.0025) ÷ {easy + 1} ≈ {a.toFixed(4)}
      </p>
      <p className="demo-note">
        A starts with a large miss, then copies the easy moves closely. B makes a small error of 0.1 on every move.{" "}
        {a < 0.01
          ? "A now has a lower average error, even though it chose the wrong object."
          : "Add more easy moves and watch A’s average error shrink."}
      </p>
    </>
  );
}

export function GraspSlope() {
  const [mode, setMode] = useState(0);
  const points = mode ? [52, 47, 51] : [41, 49, 60];
  const slope = (points[2] - points[0]) / 20;
  const mean = points.reduce((sum, y) => sum + y, 0) / 3;
  return (
    <>
      <p className="demo-question">How closely does the gripper follow the object?</p>
      <Choices labels={["Follows the object", "Barely reacts"]} selected={mode} change={setMode} />
      <svg viewBox="0 0 300 185" className="demo-diagram" aria-hidden="true" fontSize="13" fill="var(--text-muted)">
        <text x="45" y="14">
          Gripper position (cm)
        </text>
        {[40, 50, 60].map((x, i) => (
          <g key={x}>
            <path d={`M45 ${140 - i * 55}H270M${55 + i * 100} 24V145`} stroke="var(--border)" />
            <text x="18" y={145 - i * 55}>
              {x}
            </text>
            <text x={55 + i * 100} y="160" textAnchor="middle">
              {x}
            </text>
          </g>
        ))}
        <line
          x1="55"
          y1={140 - (mean - 10 * slope - 40) * 5.5}
          x2="255"
          y2={140 - (mean + 10 * slope - 40) * 5.5}
          stroke="var(--accent)"
          strokeWidth="3"
        />
        {points.map((y, i) => (
          <circle key={i} cx={55 + i * 100} cy={140 - (y - 40) * 5.5} r="6" fill="var(--action)" />
        ))}
        <text x="155" y="181" textAnchor="middle">
          Object position (cm)
        </text>
      </svg>
      <p className="demo-result" aria-live="polite">
        Slope = ({points[2]} − {points[0]}) ÷ (60 − 40) = {slope}
      </p>
      <p className="demo-note">
        For objects at 40, 50 and 60 cm the gripper closes at {points.join(", ")} cm. The three object positions are evenly
        spaced, so the two ends give the slope of the fitted line.
      </p>
    </>
  );
}
