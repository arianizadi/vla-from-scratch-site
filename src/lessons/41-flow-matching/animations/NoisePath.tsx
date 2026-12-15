"use client";

import { AnimationFrame, Arrow, Dot, Label, Move, Path, lerp } from "@/animations";

const ACTION: [number, number] = [376, 204];
const NOISE: [number, number] = [88, 72];
const mix = (s: number): [number, number] => [lerp(ACTION[0], NOISE[0], s), lerp(ACTION[1], NOISE[1], s)];

const dx = NOISE[0] - ACTION[0];
const dy = NOISE[1] - ACTION[1];
const unit = Math.hypot(dx, dy);
const ARROW: [number, number] = [(dx / unit) * 76, (dy / unit) * 76];
/** Beside the middle of the arrow, on the side away from the line's labels. */
const TARGET_LABEL: [number, number] = [ARROW[0] / 2 + (dy / unit) * 22, ARROW[1] / 2 - (dx / unit) * 22];

export function NoisePath() {
  const s = (step: number) => (step >= 4 ? 0.5 : 0.25);
  return (
    <AnimationFrame
      title="One training example"
      description="A dot moves from the expert’s action of 2 toward a random value of −1. At 25% noise the mixture is 1.25, and at 50% it is 0.5. The arrow from the action to the noise stays at −3."
      steps={[
        "The orange dot stands for the expert’s action. Take one number, say 2.",
        "Pair it with a random number, for example −1.",
        "At 25% noise, the mixture is a quarter of the way from 2 to −1, or 1.25.",
        "The arrow points from action to noise. For our number, that’s −1 − 2 = −3.",
        "At 50% noise, the mixture is 0.5. The same pair still gives an arrow of −3.",
      ]}
      size={[480, 270]}
    >
      {(step) => {
        const [mx, my] = mix(s(step));
        return (
          <>
            <Path d={`M${ACTION[0]} ${ACTION[1]}L${NOISE[0]} ${NOISE[1]}`} tone="faint" dashed drawn={step >= 2} width={2} />

            <Dot x={ACTION[0]} y={ACTION[1]} r={9} tone="action" />
            <Label x={ACTION[0]} y={ACTION[1] + 26} tone="action" weight={700}>
              action 2
            </Label>
            <Label x={ACTION[0]} y={ACTION[1] + 46} tone="faint" size={13} opacity={step >= 2 ? 1 : 0}>
              no noise
            </Label>

            <Dot x={NOISE[0]} y={NOISE[1]} r={9} tone="muted" opacity={step >= 1 ? 1 : 0} scale={step >= 1 ? 1 : 0.4} />
            <Label x={NOISE[0]} y={NOISE[1] - 26} tone="muted" weight={700} opacity={step >= 1 ? 1 : 0}>
              noise −1
            </Label>
            <Label x={NOISE[0]} y={NOISE[1] + 28} tone="faint" size={13} opacity={step >= 2 && step < 4 ? 1 : 0}>
              all noise
            </Label>

            <Move x={mx} y={my} opacity={step >= 2 ? 1 : 0}>
              <Arrow from={[0, 0]} to={ARROW} tone="accent" width={3} drawn={step >= 3} />
              <Dot x={0} y={0} r={7} tone="ink" />
              <Label x={-14} y={26} tone="ink" size={14} anchor="end" mono>
                {`noise ${Math.round(s(step) * 100)}%`}
              </Label>
              <Label x={TARGET_LABEL[0]} y={TARGET_LABEL[1]} tone="accent" size={14} weight={700} anchor="end" opacity={step >= 3 ? 1 : 0}>
                learn this
              </Label>
            </Move>
          </>
        );
      }}
    </AnimationFrame>
  );
}
