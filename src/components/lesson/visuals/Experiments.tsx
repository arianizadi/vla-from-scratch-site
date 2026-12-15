"use client";

import { useState } from "react";
import { Bar, Choices, Slider } from "./controls";

export function Memory() {
  const [training, setTraining] = useState(0.3);
  const total = 4.4 + 6 * training;
  return (
    <>
      <p className="demo-question">Which numbers still need a place in memory?</p>
      <Slider label="Trainable weights" unit=" billion" value={training} min={0.1} max={2.2} step={0.1} change={setTraining} />
      <Bar label="All weights" share={0.25} value="4.4 GB" />
      <Bar label="Extra copies" share={(6 * training) / 17.6} value={(6 * training).toFixed(1) + " GB"} tone="action" />
      <p className="demo-result" aria-live="polite">
        2 × (2.2 + 3 × {training}) = {total.toFixed(1)} GB
      </p>
      <p className="demo-note">
        Only trainable weights need the three extra copies in this estimate. The first bar stays fixed even when most weights
        are frozen.
      </p>
    </>
  );
}

export function Looking() {
  const [needed, setNeeded] = useState(8);
  return (
    <>
      <p className="demo-question">How many moments force the robot to look?</p>
      <svg className="demo-diagram" viewBox="0 0 264 114" aria-hidden="true">
        {Array.from({ length: 66 }, (_, i) => (
          <rect
            key={i}
            x={2 + (i % 11) * 24}
            y={3 + Math.floor(i / 11) * 19}
            rx="3"
            width="20"
            height="13"
            fill={i < needed ? "var(--vision)" : "var(--surface)"}
            stroke={i < needed ? "var(--vision)" : "var(--border-strong)"}
          />
        ))}
      </svg>
      <Slider label="Moments that need the image" min={0} max={66} value={needed} change={setNeeded} />
      <p className="demo-result" aria-live="polite">
        {needed} ÷ 66 ≈ {Math.round((100 * needed) / 66)}%
      </p>
      <p className="demo-note">
        Each tile represents one moment in a demonstration. Only the filled tiles require the camera. The others can reward a
        shortcut.
      </p>
    </>
  );
}

export function Saves() {
  const [n, setN] = useState(6);
  return (
    <>
      <p className="demo-question">How far would a crash set you back?</p>
      <svg viewBox="0 0 300 62" className="demo-diagram" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => (
          <g key={i} transform={`translate(${10 + (i * 280) / n} 0)`}>
            <rect y="15" width={280 / n - 2} height="17" rx="3" fill={i === 0 ? "var(--action)" : "var(--accent)"} />
            <path d={`M${280 / n - 1} 6v29`} stroke="var(--text)" strokeWidth="1.5" />
          </g>
        ))}
        <text x="10" y="54" fill="var(--text-muted)" fontSize="14">
          Start
        </text>
        <text x="290" y="54" textAnchor="end" fill="var(--text-muted)" fontSize="14">
          76 min
        </text>
      </svg>
      <Slider label="Evenly spaced saves" min={1} max={16} value={n} change={setN} />
      <p className="demo-result" aria-live="polite">
        76 ÷ {n} ≈ {(76 / n).toFixed(1)} min per interval
      </p>
      <p className="demo-note">
        The most work at risk is one interval. If a crash is equally likely at any moment, the average loss is about{" "}
        {(38 / n).toFixed(1)} minutes.
      </p>
    </>
  );
}

export function Travel() {
  const [speed, setSpeed] = useState(2);
  const travel = speed * 0.4;
  return (
    <>
      <p className="demo-question">How far could a stem drift before the next look?</p>
      <svg viewBox="0 0 300 117" className="demo-diagram" aria-hidden="true" fontSize="13" fill="var(--text-muted)">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${30 + 60 * i} 0)`}>
            <path d="M0 75v8" stroke="var(--border-strong)" />
            <text y="101" textAnchor="middle">
              {i} cm
            </text>
          </g>
        ))}
        <path d="M30 78H270M30 75V14" stroke="var(--border-strong)" strokeDasharray="4 2" />
        <rect x="30" y="69" height="5" width={travel * 60} fill="var(--action)" />
        <g transform={`translate(${30 + travel * 60} 0)`} fill="var(--vision)">
          <path d="M0 67V18" stroke="var(--vision)" strokeWidth="4" strokeLinecap="round" />
          <path d="M0 50q-23 0-23-21Q0 29 0 50M0 35Q0 13 22 13Q22 35 0 35" />
        </g>
      </svg>
      <Slider label="Stem speed" unit=" cm/s" value={speed} min={0} max={10} change={setSpeed} />
      <p className="demo-result" aria-live="polite">
        {speed} cm/s × 0.4 s = {travel.toFixed(1)} cm
      </p>
      <p className="demo-note">
        The robot executes eight commands at 20 per second. The unseen movement during those 0.4 seconds grows with speed.
      </p>
    </>
  );
}

export function Schedule() {
  const [seen, setSeen] = useState(3.6);
  const factor = (length: number, x: number) => 0.5 * (1 + Math.cos((Math.PI * x) / length));
  return (
    <>
      <p className="demo-question">Why does one plan slow down first?</p>
      <svg className="demo-diagram" viewBox="0 0 314 153" fontSize="13" fill="var(--text-muted)" aria-hidden="true">
        <path d="M48 10V120H298" stroke="var(--border-strong)" fill="none" />
        <path d={`M${48 + 25 * seen} 10V120`} stroke="var(--text-muted)" strokeDasharray="3 3" />
        {[10, 5].map((length, i) => (
          <g key={length} stroke={i ? "var(--action)" : "var(--accent)"}>
            <polyline
              points={Array.from({ length: 81 }, (_, j) =>
                [48 + (25 * length * j) / 80, 120 - 105 * factor(length, (length * j) / 80)].join(","),
              ).join(" ")}
              strokeWidth="3"
              fill="none"
            />
            <circle cx={48 + 25 * seen} cy={120 - 105 * factor(length, seen)} r="5" fill="var(--surface)" strokeWidth="3" />
          </g>
        ))}
        <text x="4" y="19">
          100%
        </text>
        <text x="16" y="123">
          0%
        </text>
        {[0, 5, 10].map((n) => (
          <text key={n} x={48 + 25 * n} y="141" textAnchor="middle">
            {n}M
          </text>
        ))}
      </svg>
      <Slider label="Examples seen" unit=" million" value={seen} min={0} max={5} step={0.1} change={setSeen} />
      <p className="demo-result" aria-live="polite">
        <span style={{ color: "var(--action)" }}>5M plan · {Math.round(factor(5, seen) * 100)}%</span>
        {" / "}
        <span style={{ color: "var(--accent)" }}>10M plan · {Math.round(factor(10, seen) * 100)}%</span>
      </p>
      <p className="demo-note">
        Each percentage is the step size relative to its starting value. At the same number of examples the shorter plan is
        further through its schedule.
      </p>
    </>
  );
}

export function PlantChoice() {
  const [three, setThree] = useState(50);
  const [choice, setChoice] = useState(0);
  return (
    <>
      <p className="demo-question">Can one fixed answer find the second shoot from the top?</p>
      <Slider label="Plants with three shoots" value={three} min={0} max={100} step={5} unit="%" change={setThree} />
      <Bar label="Middle" share={three / 100} value={three + "%"} tone="vision" />
      <Bar label="Lowest" share={1 - three / 100} value={100 - three + "%"} />
      <Choices labels={["Always middle", "Always lowest"]} selected={choice} change={setChoice} />
      <p className="demo-result" aria-live="polite">
        Your rule · {choice ? 100 - three : three}% correct. Best fixed rule · {Math.max(three, 100 - three)}%.
      </p>
      <p className="demo-note">
        The rest have two shoots. On those plants, second from the top is the lowest. To do better than the best fixed rule on a
        mixed set, the model needs information about each plant.
      </p>
    </>
  );
}
