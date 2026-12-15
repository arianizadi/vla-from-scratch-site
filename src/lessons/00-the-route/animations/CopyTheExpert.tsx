"use client";

import { AnimationFrame, Bracket, Dot, Gripper, Label, Path, Thing } from "@/animations";

const TABLE = 228;
const START: [number, number] = [84, 110];
const CUBE_A = 330;
const CUBE_B = 196;
const END_Y = 184;

function reachPath(endX: number): string {
  return `M${START[0]} ${START[1]}Q${(START[0] + endX) / 2 + 20} ${START[1] - 30} ${endX} ${END_Y}`;
}

const GUESSES = [
  { end: CUBE_A + 74, from: 1, to: 2 },
  { end: CUBE_A + 22, from: 3, to: 3 },
];

export function CopyTheExpert() {
  return (
    <AnimationFrame
      title="Learning from a demonstration"
      description="An expert's reach to a cube is recorded. The model guesses a reach from the same picture and misses to the right. The gap between the two is the error, and training nudges the model so the next guess lands closer. After thousands of demonstrations, its reach matches the expert's in a scene it never saw."
      steps={[
        "An expert reaches for the cube. We record what it saw and did.",
        "The model guesses a move from the same picture.",
        "Measure the gap between the guess and the expert's move.",
        "Nudge the model so its guess lands closer.",
        "Thousands of demonstrations later, it gets new scenes right too.",
      ]}
      size={[480, 280]}
    >
      {(step) => {
        const sceneB = step >= 4;
        const cube = sceneB ? CUBE_B : CUBE_A;
        const gapEnd = step >= 3 ? GUESSES[1].end : GUESSES[0].end;
        return (
          <>
            <Path d={`M20 ${TABLE}H460`} tone="faint" width={2} />
            <Thing kind="cube" x={cube} y={TABLE} tone="action" size={30} active />
            <Gripper x={START[0]} y={START[1] - 42} open={1} tone="ink" />

            <path d="M32 30H74" className="t-action a-stroke" strokeWidth={3} strokeDasharray="5 4" />
            <Label x={86} y={30} tone="action" size={16} weight={700} anchor="start">
              Expert
            </Label>
            <Path d="M248 30H290" tone="accent" width={3} drawn={step >= 1} />
            <Label x={302} y={30} tone="accent" size={16} weight={700} anchor="start" opacity={step >= 1 ? 1 : 0}>
              Model’s guess
            </Label>

            <Path d={reachPath(CUBE_A)} tone="action" width={3} dashed drawn={!sceneB} />
            <Dot x={CUBE_A} y={END_Y} r={5} tone="action" opacity={sceneB ? 0 : 1} />

            {GUESSES.map((guess, index) => (
              <Path
                key={index}
                d={reachPath(guess.end)}
                tone="accent"
                width={2.5}
                drawn={step >= guess.from && step <= guess.to}
                opacity={step >= guess.from && step <= guess.to ? 1 : 0}
              />
            ))}
            <Dot x={gapEnd} y={END_Y} r={5} tone="accent" opacity={step >= 1 && !sceneB ? 1 : 0} />

            <Bracket x1={CUBE_A} x2={gapEnd} y={TABLE + 18} label="error" below tone="ink" opacity={step >= 2 && !sceneB ? 1 : 0} />

            <Path d={reachPath(CUBE_B)} tone="action" width={5} dashed drawn={sceneB} />
            <Path d={reachPath(CUBE_B)} tone="accent" width={2.5} drawn={sceneB} delay={300} />
            <Dot x={CUBE_B} y={END_Y} r={5} tone="accent" opacity={sceneB ? 1 : 0} delay={700} />
            <Label x={240} y={TABLE + 26} tone="success" size={16} weight={700} opacity={sceneB ? 1 : 0} delay={700}>
              The two paths match on a new table
            </Label>
          </>
        );
      }}
    </AnimationFrame>
  );
}
