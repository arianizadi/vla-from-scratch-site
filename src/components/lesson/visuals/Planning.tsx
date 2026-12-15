"use client";

import { useState } from "react";
import { Gripper, Thing } from "@/animations/primitives/robot";
import { Bar, Slider } from "./controls";

const count = new Intl.NumberFormat("en-US");

export function Accumulation() {
  const [steps, setSteps] = useState(40);
  const spread = 0.01 * Math.sqrt(steps);
  return (
    <>
      <p className="demo-question">How much can small errors add up?</p>
      <Slider label="Commands" min={1} max={100} value={steps} change={setSteps} />
      <Bar label="One target" value="0.010 rad" share={0.1} tone="vision" />
      <Bar label="Add changes" value={spread.toFixed(3) + " rad"} share={spread / 0.1} tone="action" />
      <p className="demo-result" aria-live="polite">
        0.01 × √{steps} ≈ {spread.toFixed(3)} rad
      </p>
      <p className="demo-note">
        Each command has an independent random error. Adding changes lets those errors build up. Try 25 commands, then 100.
        Quadrupling the number of commands doubles the spread.
      </p>
    </>
  );
}

export function Normalize() {
  const [angle, setAngle] = useState(-1.52);
  // Work in hundredths of a radian so the midpoint reads exactly zero.
  const z = (Math.round(angle * 100) + 157) / 5;
  const x = 160 + z * 40;
  return (
    <>
      <p className="demo-question">How far is the joint from its usual angle?</p>
      <svg className="demo-diagram" viewBox="0 0 320 116" aria-hidden="true" textAnchor="middle" fontSize="16">
        <path d="M40 40H280M40 76H280" stroke="var(--border-strong)" strokeWidth="2" />
        {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
          <g key={n} transform={`translate(${160 + n * 40} 0)`} fill="var(--text-muted)">
            <path d="M0 34V46M0 70V82" stroke="var(--text-muted)" strokeWidth="2" />
            {n % 3 === 0 && <text y="22">{(-1.57 + n * 0.05).toFixed(2)} rad</text>}
            <text y="105">{n}</text>
          </g>
        ))}
        <path d={`M${x} 40V76`} stroke="var(--accent)" strokeDasharray="3 3" strokeWidth="2" />
        <circle cx={x} cy="40" r="7" fill="var(--action)" />
        <circle cx={x} cy="76" r="7" fill="var(--accent)" />
      </svg>
      <Slider label="Joint angle" min={-1.72} max={-1.42} step={0.01} value={angle} unit=" rad" change={setAngle} />
      <p className="demo-result" aria-live="polite">
        ({angle} + 1.57) ÷ 0.05 = {z}
      </p>
      <p className="demo-note">
        The top ruler measures radians. The bottom ruler counts steps of 0.05 rad from the average. Set the angle to −1.57 to
        line up with zero.
      </p>
    </>
  );
}

/** The dotted line marks the exact centre where the fingers close. */
function Aim({ x }: { x: number }) {
  return (
    <>
      <path d={`M${x} 32V101`} stroke="var(--accent)" strokeDasharray="3 3" strokeWidth="2" />
      <Gripper x={x} y={5} />
      <path d={`M${x - 5} 107h10l-5 -7Z`} fill="var(--accent)" />
    </>
  );
}

export function TwoTargets() {
  const [aim, setAim] = useState(0);
  const left = (aim + 10) ** 2;
  const right = (aim - 10) ** 2;
  return (
    <>
      <p className="demo-question">Why does aiming at the gap score so well?</p>
      <svg className="demo-diagram" viewBox="0 0 320 137" aria-hidden="true" textAnchor="middle" fontSize="16">
        <path d="M16 96H304" stroke="var(--border-strong)" strokeWidth="2" />
        <Aim x={160 + aim * 11} />
        {[-10, 0, 10].map((cm) => (
          <g key={cm}>
            {cm !== 0 && <Thing x={160 + cm * 11} y={95} kind="cube" tone="action" size={34} />}
            <text x={160 + cm * 11} y="128" fill="var(--text-muted)">
              {cm} cm
            </text>
          </g>
        ))}
      </svg>
      <Slider label="Aim" value={aim} min={-10} max={10} unit=" cm" change={setAim} />
      <p className="demo-result" aria-live="polite">
        ({left} + {right}) ÷ 2 = {(left + right) / 2} cm²
      </p>
      <p className="demo-note">
        The left cube is {aim + 10} cm from the aim point and the right cube is {10 - aim} cm away. Square both distances and
        average them. The lowest score puts the gripper between the cubes.
      </p>
    </>
  );
}

export function Windows() {
  const [frames, setFrames] = useState(66);
  return (
    <>
      <p className="demo-question">How many examples fit in 1,500 demonstrations?</p>
      <Slider label="Frames per demonstration" value={frames} min={15} max={90} change={setFrames} />
      <svg className="demo-diagram" viewBox="0 0 320 145" aria-hidden="true" fontSize="16">
        <text x="4" y="23" fill="var(--text-muted)">
          Frames
        </text>
        <rect x="86" y="8" width="227.6" height="18" rx="2" fill="var(--border)" />
        {Array.from({ length: frames }, (_, i) => (
          <rect key={i} x={86 + i * 2.53} y="8" width="2" height="18" fill="var(--vision)" />
        ))}
        {[1, frames - 7, frames].map((start, row) => (
          <g key={row} transform={`translate(0 ${44 + row * 34})`}>
            <text x="4" y="16" fill="var(--text-muted)">
              Frame {start}
            </text>
            {Array.from({ length: 15 }, (_, i) => {
              const real = start + i <= frames;
              return (
                <rect
                  key={i}
                  x={86 + i * 15.4}
                  width="12"
                  height="22"
                  rx="2"
                  fill={real ? "var(--action)" : "var(--surface)"}
                  stroke={real ? "var(--action)" : "var(--border-strong)"}
                  strokeWidth="1.4"
                  strokeDasharray={real ? undefined : "3 2"}
                />
              );
            })}
          </g>
        ))}
      </svg>
      <p className="demo-result" aria-live="polite">
        1,500 × {frames} = {count.format(1500 * frames)} examples
      </p>
      <p className="demo-note">
        Each frame starts one example. Here are three of them. Near the end, copies fill the dashed boxes. Training scores only
        the recorded commands in the solid boxes.
      </p>
    </>
  );
}

export function Latency() {
  const [ms, setMs] = useState(190);
  const ticks = ms / 50;
  const x = 16 + ticks * 48;
  return (
    <>
      <p className="demo-question">How old is the picture when the plan arrives?</p>
      <svg className="demo-diagram" viewBox="0 0 320 108" aria-hidden="true" fontSize="16" fill="var(--text-muted)">
        <text x="16" y="20">
          Picture taken
        </text>
        <text x="304" y="20" textAnchor="end">
          Time in ticks
        </text>
        <rect x="16" y="43" width="288" height="18" rx="3" fill="var(--border)" />
        <rect x="16" y="43" width={48 * ticks} height="18" rx="3" fill="var(--accent)" />
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} transform={`translate(${16 + i * 48} 0)`}>
            <path d="M0 43V61" stroke="var(--surface)" strokeWidth="2" />
            <path d="M0 62V69" stroke="var(--border-strong)" strokeWidth="2" />
            <text y="90" textAnchor="middle">
              {i}
            </text>
          </g>
        ))}
        <path d={`M${x - 6} 30h12l-6 10Z`} fill="var(--action)" />
      </svg>
      <Slider label="Thinking time" min={0} max={300} step={10} value={ms} unit=" ms" change={setMs} />
      <p className="demo-result" aria-live="polite">
        {ms} ÷ 50 = {ticks} {ticks === 1 ? "tick" : "ticks"}
      </p>
      <p className="demo-note">
        The triangle marks when the plan arrives. A real arm gets a command every 50 ms. The scene can change while the model
        thinks.
      </p>
    </>
  );
}

export function Drift() {
  const [steps, setSteps] = useState(66);
  const independent = steps / 100;
  const bound = steps ** 2 / 100;
  return (
    <>
      <p className="demo-question">What if one mistake leads to more?</p>
      <Slider label="Steps in a run" min={1} max={100} value={steps} change={setSteps} />
      <Bar label="Isolated" value={independent} share={independent / steps} tone="vision" />
      <Bar label="Upper bound" value={bound} share={bound / steps} tone="action" />
      <div className="demo-result" aria-live="polite">
        <p>
          0.01 × {steps} = {independent}
        </p>
        <p>
          0.01 × {steps}² = {bound}
        </p>
      </div>
      <p className="demo-note">
        At a 1% error rate, the first bar shows the average number of isolated mistakes. The second shows how many steps
        mistakes could cost if they spread. Each full bar is one run.
      </p>
    </>
  );
}

export function Comparisons() {
  const [tokens, setTokens] = useState(441);
  return (
    <>
      <p className="demo-question">What happens when the token row gets longer?</p>
      <Slider label="Tokens in the row" min={18} max={441} value={tokens} change={setTokens} />
      <svg className="demo-diagram" viewBox="0 0 320 162" aria-hidden="true" fontSize="16" textAnchor="middle">
        {[18, tokens].map((n, index) => (
          <g key={index} transform={`translate(${20 + index * 160} 10)`}>
            <rect width="120" height="120" rx="4" stroke="var(--border-strong)" fill="var(--surface)" />
            <rect width={(120 * n) / 441} height={(120 * n) / 441} fill={index ? "var(--accent)" : "var(--vision)"} />
            <text x="60" y="144" fill="var(--text-muted)">
              {n} × {n}
            </text>
          </g>
        ))}
      </svg>
      <p className="demo-result" aria-live="polite">
        {tokens}² = {count.format(tokens ** 2)} comparisons
      </p>
      <p className="demo-note">
        Each token compares with the whole row, including its own position. The square’s area counts those pairs. One summary
        gives 18 tokens and 324 comparisons. Try 18, then double it to 36.
      </p>
    </>
  );
}

export function Following() {
  const [travel, setTravel] = useState(10);
  return (
    <>
      <p className="demo-question">The cube moves 10 cm. Does the gripper follow?</p>
      <svg className="demo-diagram" viewBox="0 0 320 137" aria-hidden="true" fontSize="16" textAnchor="middle">
        <path d="M16 96H304" stroke="var(--border-strong)" strokeWidth="2" />
        <rect
          x="33"
          y="61"
          width="34"
          height="34"
          rx="3"
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path d="M78 78H235m-8 -8 8 8-8 8" fill="none" stroke="var(--vision)" strokeWidth="2.5" />
        <Aim x={50 + travel * 22} />
        <Thing kind="cube" tone="action" x={270} y={95} size={34} />
        <text x="50" y="128" fill="var(--text-muted)">
          Start
        </text>
        <text x="270" y="128" fill="var(--text-muted)">
          +10 cm
        </text>
      </svg>
      <Slider label="Gripper travel" value={travel} min={0} max={10} unit=" cm" change={setTravel} />
      <p className="demo-result" aria-live="polite">
        Slope = {travel} ÷ 10 = {travel / 10}
      </p>
      <p className="demo-note">
        {travel === 10
          ? "The gripper moves as far as the cube."
          : travel === 0
            ? "The gripper stays at the old position."
            : `The gripper falls ${10 - travel} cm short.`}{" "}
        Here both start together. In the lab we estimate the slope across many trials.
      </p>
    </>
  );
}
