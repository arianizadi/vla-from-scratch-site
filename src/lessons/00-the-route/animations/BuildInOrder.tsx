"use client";

import { AnimationFrame, Arrow, Box, Chip, Gripper, Label, Move, Path, Thing } from "@/animations";

const PARTS = [
  { label: "Language", action: "reads words", tone: "language" },
  { label: "Vision", action: "sees images", tone: "vision" },
  { label: "Action", action: "moves the arm", tone: "action" },
] as const;

export function BuildInOrder() {
  return (
    <AnimationFrame
      title="The course, piece by piece"
      description="The course builds three parts in order. One reads words, one sees images and one makes moves. Together they form a vision-language-action model."
      steps={[
        "Start with language. The words tell the robot which object you want.",
        "Add vision. The camera shows where the red cube is.",
        "The action part uses the picture and the words to guide the gripper.",
        "Put them together and you have a vision-language-action model, or VLA.",
      ]}
      size={[480, 260]}
    >
      {(step) => {
        const joined = step === 3;
        const positions = [
          [240, 325, 395],
          [155, 325, 395],
          [85, 240, 395],
          [108, 240, 372],
        ][step];
        return (
          <>
            <Move x={positions[0]} y={56}>
              <Chip x={0} y={0} text="red cube" tone="language" size={16} />
            </Move>
            <Move x={positions[1]} y={56} opacity={step >= 1 ? 1 : 0}>
              <rect x={-56} y={-30} width={112} height={60} rx={8} strokeWidth={1.5} className="t-vision a-fill-soft a-stroke" />
              <Path d="M-56 15H56" tone="vision" width={1.5} />
              <Thing kind="can" x={-34} y={15} size={20} tone="vision" />
              <Thing kind="cube" x={0} y={15} size={20} tone="vision" />
              <Thing kind="nut" x={34} y={15} size={20} tone="vision" />
            </Move>
            <Move x={positions[2]} y={56} opacity={step >= 2 ? 1 : 0}>
              <Thing kind="cube" x={0} y={22} size={28} tone="action" />
              <Gripper x={0} y={-28} open={0.74} />
            </Move>

            {PARTS.map((part, index) => (
              <Move key={part.label} x={positions[index]} opacity={step >= index ? 1 : 0}>
                <Arrow from={[0, 93]} to={[0, 115]} tone={part.tone} drawn={step >= index && !joined} />
                <Box
                  x={0}
                  y={154}
                  w={132}
                  h={64}
                  label={part.label}
                  sub={part.action}
                  tone={part.tone}
                  filled
                  radius={joined ? 3 : 10}
                  active={step === index}
                />
              </Move>
            ))}

            <rect
              className="a-t t-ink a-stroke"
              x={34}
              y={114}
              width={412}
              height={80}
              rx={12}
              fill="none"
              strokeWidth={2}
              style={{ opacity: joined ? 1 : 0, transitionDelay: joined ? "300ms" : undefined }}
            />
            <Label x={240} y={224} tone="ink" size={18} weight={700} opacity={joined ? 1 : 0} delay={400}>
              One model sees, reads and acts
            </Label>
          </>
        );
      }}
    </AnimationFrame>
  );
}
