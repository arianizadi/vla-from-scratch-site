"use client";

import { AnimationFrame, Dot, Label } from "@/animations";
import { TARGETS, noise, tidy, trajectory } from "./toy";

const UNIT = 62;
const CX = 240;
const CY = 150;
const toX = (x: number) => tidy(CX + x * UNIT);
const toY = (y: number) => tidy(CY - y * UNIT);

/** 44 noise points and where each is after every one of the 10 flow steps. */
const PATHS = noise(44, 11, 2.2).map((start) => trajectory(start, 10));
/** Which flow step each animation step shows. */
const FRAMES = [0, 2, 5, 7, 10];

export function FlowSampling() {
  return (
    <AnimationFrame
      title="From random numbers to a reach"
      description="Each dot represents a separate attempt at planning a reach. In this example, the dots first move toward the middle, then split into two groups near the demonstrated actions."
      steps={[
        "Each dot starts a separate plan from random numbers.",
        "At first both reaches look likely, so the dots drift toward the average.",
        "As noise falls, a dot on the left fits the left reach better.",
        "The dots split into two groups, one for each reach.",
        "Here all the dots finish near a target. The arm would follow one plan.",
      ]}
      size={[480, 330]}
      hold={[1800, 1800, 1800, 1800, 3400]}
    >
      {(step) => {
        const k = FRAMES[step];
        return (
          <>
            <rect x={toX(-0.5)} y={12} width={UNIT} height={276} rx={10} className="t-failure a-fill-soft" opacity={0.7} />
            <Label x={CX} y={26} tone="failure" size={13}>
              the gap
            </Label>

            {TARGETS.map(([tx, ty], index) => (
              <g key={index}>
                <Dot x={toX(tx)} y={toY(ty)} r={14} tone="ink" hollow />
                <Label x={toX(tx)} y={312} tone="ink" size={14} weight={700}>
                  {index === 0 ? "demo A" : "demo B"}
                </Label>
              </g>
            ))}

            {PATHS.map((path, index) => {
              const [x, y] = path[k];
              return <Dot key={index} x={toX(x)} y={toY(y)} r={4.5} tone="action" delay={index * 6} />;
            })}

            <Label x={12} y={26} tone="muted" size={13} anchor="start" mono>
              {`flow step ${k} of 10`}
            </Label>
          </>
        );
      }}
    </AnimationFrame>
  );
}
