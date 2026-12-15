"use client";

import { useState } from "react";
import { Gripper, Thing } from "@/animations/primitives/robot";
import { Bar, Choices, Slider } from "./controls";

export function Miss() {
  const [guess, setGuess] = useState(2);
  return (
    <>
      <p className="demo-question">Is a miss to the left as costly as a miss to the right?</p>
      <svg viewBox="0 0 320 134" className="demo-diagram" aria-hidden="true">
        <Gripper x={40 + 40 * guess} y={6} />
        <Thing x={160} y={91} size={34} kind="cube" tone="vision" />
        <path d="M18 92H302" stroke="var(--border-strong)" />
        {Array.from({ length: 7 }, (_, i) => (
          <text key={i} x={40 + 40 * i} y="115" textAnchor="middle" fill="var(--text-muted)" fontSize="14">
            {i}
          </text>
        ))}
      </svg>
      <Slider label="Predicted move" value={guess} min={0} max={6} unit=" cm" change={setGuess} />
      <p className="demo-result" aria-live="polite">
        ({guess} − 3)² = {(guess - 3) ** 2} cm²
      </p>
      <p className="demo-note">
        The teacher moves 3 cm. Try 2 cm, then 4 cm. Squaring gives both one-centimetre misses the same cost.
      </p>
    </>
  );
}

export function RowLength() {
  const [mode, setMode] = useState(0);
  const scene = mode ? 1 : 424;
  const total = scene + 17;
  return (
    <>
      <p className="demo-question">How much of the row describes the scene?</p>
      <Choices labels={["Every patch", "One summary"]} selected={mode} change={setMode} />
      <Bar label="Scene" value={scene} share={scene / total} tone="vision" />
      <Bar label="Actions" value={15} share={15 / total} tone="action" />
      <Bar label="Noise and joints" value={2} share={2 / total} />
      <p className="demo-result" aria-live="polite">
        1 + {scene} + 1 + 15 = {total} tokens
      </p>
      <p className="demo-note">
        The bars show shares of this row.{" "}
        {mode
          ? "One summary saves space but can hide where the cube is."
          : "Two images of 196 tiles each plus 32 word slots make 424 scene tokens."}
      </p>
    </>
  );
}

export function Guessing() {
  const [n, setCount] = useState(3);
  return (
    <>
      <p className="demo-question">If the robot ignores the words, how often could it be right?</p>
      <svg className="demo-diagram" viewBox="0 0 310 110" aria-hidden="true">
        <Gripper x={155 - (n - 1) * 35} y={5} />
        {(["can", "cube", "nut", "tee"] as const).slice(0, n).map((kind, i) => (
          <Thing key={kind} x={155 + (2 * i - n + 1) * 35} y={96} size={39} kind={kind} tone="vision" />
        ))}
        <path d="M15 98H295" stroke="var(--border-strong)" />
      </svg>
      <Slider label="Objects on the table" value={n} min={1} max={4} change={setCount} />
      <p className="demo-result" aria-live="polite">
        1 ÷ {n} ≈ {(100 / n).toFixed(1)}%
      </p>
      <p className="demo-note">
        If each object is equally likely to be named, always reaching for the leftmost one works once in every {n}{" "}
        {n === 1 ? "try" : "tries"} on average.
      </p>
    </>
  );
}

export function LastMove() {
  const [current, setCurrent] = useState(124);
  const next = current + current - 100;
  return (
    <>
      <p className="demo-question">Can you guess the next target with the camera covered?</p>
      <Slider label="Current position" value={current} min={100} max={140} unit=" mm" change={setCurrent} />
      {[100, current, next].map((v, i) => (
        <Bar
          key={i}
          label={["Previous", "Current", "Guess"][i]}
          value={v + " mm"}
          share={(v - 90) / 90}
          tone={i === 2 ? "action" : "vision"}
        />
      ))}
      <p className="demo-result" aria-live="polite">
        {current} + ({current} − 100) = {next} mm
      </p>
      <p className="demo-note">
        Each bar starts at 90 mm. Adding the last change again works during steady motion. The guess misses any sudden turn.
      </p>
    </>
  );
}

export function Middle() {
  const [d, setD] = useState(30);
  return (
    <>
      <p className="demo-question">Move just the can. Where does each policy aim?</p>
      <Slider label="Can moves right" value={d} min={3} max={45} step={3} unit=" cm" change={setD} />
      <Bar label="Tracks can" share={d / 45} value={d + " cm"} tone="vision" />
      <Bar label="Tracks centre" share={d / 135} value={d / 3 + " cm"} />
      <Bar label="Ignores scene" share={0} value="0 cm" tone="action" />
      <p className="demo-result" aria-live="polite">
        Centre shifts ({d} + 0 + 0) ÷ 3 = {d / 3} cm
      </p>
      <p className="demo-note">The other two objects stay still. The centre always travels one third as far as the can.</p>
    </>
  );
}
