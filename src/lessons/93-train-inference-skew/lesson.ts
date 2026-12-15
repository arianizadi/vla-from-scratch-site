import { defineLesson } from "../define";
import { HiddenAnswer } from "./animations/HiddenAnswer";
import { OneExample } from "./animations/OneExample";
import { PixelScale } from "./animations/PixelScale";
import { TwoKitchens } from "./animations/TwoKitchens";

export default defineLesson({
  slug: "93-train-inference-skew",
  idea: "The same instruction, pictures and arm position should mean the same thing to the model in a recording and on the robot.",
  beats: [
    {
      title: "Two kitchens, one recipe",
      text: "Imagine weighing flour in ounces for a recipe written in grams. Our **training path** prepares recorded examples. The **serving path** prepares live inputs when the robot acts. If they turn the same observation into different numbers, the model can fail silently. That mismatch is called **skew**.",
      animation: TwoKitchens,
    },
    {
      title: "Same picture, different numbers",
      text: "The camera stores brightness from 0 to 255. Our [caption test](/learn/32-testing-a-vlm) divided by 255 before centring the values. Training skipped that division. The model had learned a different scale. We fixed the training path and trained again.",
      animation: PixelScale,
    },
    {
      title: "Who chose the first move?",
      text: "At the start of “pick up the red cube”, the robot has no [previous move](/learn/52-history-and-shortcuts). Training filled that gap with the teacher’s first command, already pointing toward the cube. On its own, the robot received “stay still”. The clue it relied on had disappeared.",
      animation: HiddenAnswer,
    },
    {
      title: "Compare one moment both ways",
      text: "Prepare the very first frame of a recording through both paths. Compare the pictures, arm state and previous command the model receives. Check the size, range and individual values. Expect the teacher’s future moves only during training. Keep a test for each mismatch you find.",
      animation: OneExample,
    },
    {
      title: "What did the hint prove?",
      text: "We tried giving the robot the teacher’s first move during testing. It succeeded 22 times in 100, up from once. This **probe** changed one input to reveal a shortcut. The robot still needed the teacher’s help. Starting demonstrations at rest removed the mismatch, yet the shortcut persisted.",
    },
  ],
  edgeCases: [
    "A mistake both paths share passes every comparison. Both can be wrong in the same way, and only a check of what the numbers should be will find it.",
    "A test that builds its own inputs can disagree with the real robot. Feed checks the way the robot is fed.",
    "Filler added to make training batches the same length can shift where a special marker sits, while the robot, with no filler, puts it elsewhere.",
    "After the first move, repeating the last command often works. The arm can keep moving without checking where the cube is.",
  ],
  tips: [
    "Let one shared piece of code prepare inputs for both training and the robot, so there is only one way to get it wrong.",
    "Print the size and the smallest and largest value of every input, once from training and once from the robot.",
    "Write down what must never change, such as “padding a prompt must not change the answer”, and turn it into a test.",
    "To see how different demonstrations can teach a robot to use its camera, follow [a robot that recovers](/learn/103-case-self-correction).",
  ],
  takeaway: "Compare what the model receives from a recording and from the robot, then test any fix without help from the teacher.",
  related: ["10-tokens", "32-testing-a-vlm", "52-history-and-shortcuts", "94-debugging-flowchart"],
  lab: [
    { label: "Policies with and without memory of their last move", href: "/lab#history" },
    { label: "A bug shared by both paths, and the models it reached", href: "/lab#position-fix" },
  ],
  tryIt: ["padding-shift"],
});
