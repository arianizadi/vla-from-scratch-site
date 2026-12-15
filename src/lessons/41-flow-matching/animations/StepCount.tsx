"use client";

import { AnimationFrame, Dot, Label, Path } from "@/animations";
import { TARGETS, noise, tidy, trajectory } from "./toy";

/** The chapter's table: share of 10,000 toy draws within 0.1 of a target, by number of flow steps. */
const ROWS = [
  { steps: 1, landed: "none" },
  { steps: 2, landed: "a few" },
  { steps: 4, landed: "most" },
  { steps: 10, landed: "all" },
];

const UNIT = 72;
const CX = 255;
const ROW_Y = [74, 132, 190, 248];
const toX = (x: number) => tidy(CX + Math.max(-2, Math.min(2, x)) * UNIT);
const jitter = (y: number) => tidy(Math.max(-1, Math.min(1, y)) * 12);

const STARTS = noise(30, 5, 2);
const ENDS = ROWS.map((row) => STARTS.map((start) => trajectory(start, row.steps).at(-1) ?? start));

export function StepCount() {
  return (
    <AnimationFrame
      title="How many flow steps?"
      description="Each row starts with the same random points. In this example, one step puts all the points in the gap, four steps bring most points close to a target and ten bring them all close."
      steps={[
        "Each row starts with the same random points.",
        "One big step leaves every point in the gap.",
        "With two steps, a few points get close to a target.",
        "With four steps, most points get close.",
        "With ten steps, every point gets close in this example.",
      ]}
      size={[480, 290]}
    >
      {(step) => (
        <>
          <Label x={470} y={24} tone="muted" size={13} anchor="end">
            near a target
          </Label>
          {ROWS.map((row, rowIndex) => {
            const done = step >= rowIndex + 1;
            const y = ROW_Y[rowIndex];
            return (
              <g key={row.steps}>
                <Label x={16} y={y} tone={done ? "ink" : "muted"} size={14} anchor="start" weight={done ? 700 : 400}>
                  {`${row.steps} ${row.steps === 1 ? "step" : "steps"}`}
                </Label>
                <Path d={`M${toX(-2)} ${y}H${toX(2)}`} tone="faint" width={1.5} />
                {TARGETS.map(([tx]) => (
                  <Dot key={tx} x={toX(tx)} y={y} r={11} tone="ink" hollow />
                ))}
                {STARTS.map((start, index) => {
                  const [x, yy] = done ? ENDS[rowIndex][index] : start;
                  return <Dot key={index} x={toX(x)} y={y - jitter(yy)} r={3.5} tone="action" delay={index * 8} opacity={0.9} />;
                })}
                <Label x={470} y={y} tone="ink" size={16} anchor="end" weight={700} opacity={done ? 1 : 0}>
                  {row.landed}
                </Label>
              </g>
            );
          })}
        </>
      )}
    </AnimationFrame>
  );
}
