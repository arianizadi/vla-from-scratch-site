import { Gripper, Thing } from "@/animations/primitives/robot";
import { Glyph } from "@/components/ui/Glyph";

interface Check {
  title: string;
  prompt: string;
  command: string;
  order: ["can" | "cube" | "nut", "can" | "cube" | "nut", "can" | "cube" | "nut"];
  grip?: number;
  answers: [answer: string, reason: string][];
  correct: number;
}

/** A single tabletop puzzle at each module boundary. These are hypothetical scenes. */
export const checks: Record<string, Check> = {
  "03-the-landscape": {
    title: "What changed the plan?",
    prompt:
      "The scene and starting pose stay the same. You ask for the green can instead of the red cube. Which input tells the arm to change direction?",
    command: "Pick up the green can",
    order: ["can", "cube", "nut"],
    answers: [
      [
        "The camera image",
        "Both objects were in the first image too. The picture tells the arm where each object sits. It needs another clue to decide which one you want.",
      ],
      [
        "The instruction",
        "“Green can” changes which object to reach for. Next, follow those two words as the model turns them into numbers.",
      ],
    ],
    correct: 1,
  },
  "14-generation": {
    title: "What can the words tell you?",
    prompt:
      "A reader gets only the words “pick up the green can”. Someone swaps the cube and the can. Could a reader that gets just those words tell that the can moved?",
    command: "Pick up the green can",
    order: ["cube", "can", "nut"],
    answers: [
      [
        "No, the words stayed the same",
        "The input numbers are identical on both tables. The camera can supply the missing position once we turn the image into numbers too.",
      ],
      [
        "Yes, by predicting the next word",
        "It might guess a location from previous captions. The words give it no evidence about this particular swap. Which input did change?",
      ],
    ],
    correct: 0,
  },
  "32-testing-a-vlm": {
    title: "From a picture to a reach",
    prompt:
      "The camera sees the cube on the left, the can in the middle and the nut on the right. The gripper starts above the nut. What should the policy do first to pick up the can?",
    command: "Pick up the green can",
    order: ["cube", "can", "nut"],
    grip: 2,
    answers: [
      [
        "Close the gripper where it is",
        "Closing here would miss the can. Naming the objects is only half the task. Compare the hand’s position with the can’s.",
      ],
      [
        "Move the gripper left",
        "The target sits left of the hand. Next, see how to express that single change as numbers the arm can follow.",
      ],
    ],
    correct: 1,
  },
  "52-history-and-shortcuts": {
    title: "Teach the arm to recover",
    prompt:
      "Halfway through a reach the can slides to the right. The gripper keeps going to the old spot. Which demonstration would teach it how to recover?",
    command: "Pick up the green can",
    order: ["cube", "nut", "can"],
    grip: 1,
    answers: [
      [
        "Show the teacher changing course",
        "After the can moves, the camera shows its new position. Pair that picture with the teacher’s correction and the robot has an example to copy.",
      ],
      [
        "Repeat the original straight reach",
        "The original reach never shows what to do when the can moves. A policy could keep copying the last command and still score well during practice.",
      ],
    ],
    correct: 0,
  },
  "80-the-training-loop": {
    title: "Which test is fair?",
    prompt:
      "You saved two versions of the robot. One makes smaller errors in practice. How can you find out which one picks up the can more reliably?",
    command: "Pick up the green can",
    order: ["nut", "cube", "can"],
    answers: [
      [
        "Choose the lower practice error",
        "The error averages many movements together. A single bad choice at the start can ruin a lift while barely changing that average.",
      ],
      [
        "Give both the same new tables",
        "Let each one act without help on the same unseen layouts. If one lifts the can 16 times in 20 attempts, its success rate is 16 ÷ 20 = 80%.",
      ],
    ],
    correct: 1,
  },
  "112-reasoning-before-acting": {
    title: "Find the first mistake",
    prompt:
      "You ask for the second object from the left. The robot writes “pick up the blue nut” and lifts the nut cleanly. Which part would you investigate first?",
    command: "Pick up the second object from the left",
    order: ["cube", "can", "nut"],
    grip: 2,
    answers: [
      [
        "How it chose the target",
        "The green can is second. The note was already wrong before the arm moved. Give the arm the correct note on the same table and test whether it can finish the job.",
      ],
      [
        "How it closed the gripper",
        "The gripper lifted exactly what the note asked for. Read the original instruction again and count the objects from the left.",
      ],
    ],
    correct: 0,
  },
};

export function ModuleCheck({ check }: { check: Check }) {
  return (
    <section className="module-check" id="module-check" aria-labelledby="check-title">
      <div>
        <h2 className="lesson-section-title" id="check-title">
          {check.title}
        </h2>
        <p className="lesson-section-lead">{check.prompt}</p>
      </div>
      <figure>
        <figcaption>“{check.command}”</figcaption>
        <svg
          viewBox="0 0 300 138"
          role="img"
          aria-label={`Left to right, ${check.order.join(", ")}.${check.grip === undefined ? "" : " The gripper is above the " + check.order[check.grip] + "."}`}
        >
          <Gripper x={check.grip === undefined ? 150 : 60 + check.grip * 90} y={5} size={1.18} />
          <path d="M12 120H288" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
          {check.order.map((kind, i) => (
            <Thing key={kind} kind={kind} x={60 + i * 90} y={119} tone="vision" size={43} />
          ))}
        </svg>
      </figure>
      <div className="module-answers">
        <p>Choose an answer to see why.</p>
        {check.answers.map(([answer, reason], index) => (
          <details key={answer} className="lesson-try-item" name="check-answer">
            <summary>
              {answer}
              <Glyph name="chevron" size={16} />
            </summary>
            <p>
              <strong className={index === check.correct ? "text-success" : "text-action"}>
                {index === check.correct ? "That’s right." : "Look again."}
              </strong>{" "}
              {reason}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
