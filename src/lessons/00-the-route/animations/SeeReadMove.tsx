"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimationFrame, Arm, Arrow, Box, Cells, Chip, Label, Move, Path, Thing, reach } from "@/animations";

const TABLE = 246;
const BASE: [number, number] = [43, TABLE];
const LENGTHS: [number, number] = [148, 87];
const HOME = reach(BASE, [122, 132], LENGTHS);
const TARGETS = [
  { kind: "can", name: "green can", x: 304 },
  { kind: "cube", name: "red cube", x: 341 },
  { kind: "nut", name: "blue nut", x: 378 },
] as const;

type Target = (typeof TARGETS)[number];
const defaultTarget = () => TARGETS[1];
const subscribe = () => () => {};

function targetFromCover() {
  try {
    const kind = sessionStorage.getItem("vla:target");
    return TARGETS.find((target) => target.kind === kind) ?? defaultTarget();
  } catch {
    return defaultTarget();
  }
}

const STEPS = [
  "The camera shows three objects on the table.",
  "The words tell the robot which object to pick up.",
  "The joint angles tell it where the arm is now.",
  "The policy uses all three inputs to choose a small move.",
  "The words change which object the arm reaches for, even when the picture stays the same.",
];

function Inputs({ step, target }: { step: number; target: Target }) {
  return (
    <>
      <rect className="t-vision a-fill-soft a-stroke" x={28} y={14} width={128} height={60} rx={9} strokeWidth={1.5} />
      <path className="t-vision a-stroke" d="M28 60H156" strokeWidth={1.5} />
      {TARGETS.map(({ kind }, index) => (
        <Thing key={kind} kind={kind} x={54 + index * 38} y={60} size={21} tone="vision" />
      ))}
      <Label x={92} y={91} tone="vision" size={15} weight={700}>camera</Label>

      <Chip
        x={92}
        y={134}
        width={166}
        text={`Pick up the ${target.name}`}
        size={14}
        mono={false}
        tone="language"
        active={step === 1}
      />
      <Label x={92} y={164} tone="language" weight={700}>instruction</Label>

      {HOME.map((angle, index) => (
        <Move key={index} x={50 + index * 42} y={212}>
          <circle r={16} className="t-ink a-fill-surface a-stroke" strokeWidth={1.5} />
          <Move rotate={angle}>
            <path d="M0 0V-12" className="t-ink a-stroke" strokeWidth={3} strokeLinecap="round" />
            <circle r={3.5} className="t-accent a-fill" />
          </Move>
        </Move>
      ))}
      <Label x={92} y={247} tone="ink" size={15} weight={700}>joint angles</Label>
      <Arrow from={[164, 44]} to={[225, 98]} bend={-18} tone="vision" flow={step === 0} />
      <Arrow from={[181, 134]} to={[198, 134]} tone="language" drawn={step >= 1} />
      <Arrow from={[158, 212]} to={[226, 171]} bend={18} tone="ink" drawn={step >= 2} />
    </>
  );
}

export function SeeReadMove() {
  const initial = useSyncExternalStore(subscribe, targetFromCover, defaultTarget);
  const [selected, setSelected] = useState<Target>();
  const target = selected ?? initial;
  // The arm faces left as on the cover. Reflect the world position for the solver.
  const next = reach(BASE, [480 - target.x, 190], LENGTHS);

  return (
    <AnimationFrame
      title="What should the robot pick up?"
      description={`The camera image, joint angles and instruction “Pick up the ${target.name}” go into the policy. It moves the arm toward the ${target.name}. Choose another object to see how the same picture leads to a different move.`}
      steps={STEPS}
      size={[480, 270]}
      controls={(goTo) => (
        <div className="anim-targets" role="group" aria-label="Choose the object to pick up">
          {TARGETS.map((choice) => (
            <button
              key={choice.kind}
              type="button"
              aria-pressed={choice === target}
              onClick={() => {
                setSelected(choice);
                goTo(STEPS.length - 1);
              }}
            >
              {choice.name[0].toUpperCase() + choice.name.slice(1)}
            </button>
          ))}
        </div>
      )}
    >
      {(step) => (
        <>
          <Inputs step={step} target={target} />
          <Box x={245} y={134} w={82} h={62} label="policy" sub="the model" tone="ink" active={step === 3} />
          <Arrow from={[245, 171]} to={[245, 199]} tone="action" drawn={step >= 3} />
          <Cells x={241} y={212} values={next.map((angle) => Math.abs(angle) / 180)} tone="action" cell={13} gap={4} opacity={step >= 3 ? 1 : 0} />
          <Label x={241} y={244} tone="action" size={15} weight={700} opacity={step >= 3 ? 1 : 0}>next move</Label>
          <Arrow from={[272, 210]} to={[target.x, 198]} tone="action" bend={-6} drawn={step >= 3} flow={step === 4} />

          <Path d={`M286 ${TABLE}H469`} tone="faint" width={2} />
          {TARGETS.map(({ kind, x }) => (
            <Thing key={kind} kind={kind} x={x} y={TABLE} tone="action" size={24} active={step >= 1 && target.kind === kind} />
          ))}
          <g transform="translate(480 0) scale(-1 1)">
            <Arm base={BASE} lengths={LENGTHS} angles={step >= 4 ? next : HOME} />
          </g>
        </>
      )}
    </AnimationFrame>
  );
}
