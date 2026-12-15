import { defineLesson } from "../define";
import { AveragingFails } from "./animations/AveragingFails";
import { FlowSampling } from "./animations/FlowSampling";
import { NoisePath } from "./animations/NoisePath";
import { StepCount } from "./animations/StepCount";

export default defineLesson({
  slug: "41-flow-matching",
  idea: "A robot can learn to turn random numbers into a reach for either of two cubes, avoiding the empty space between them.",
  beats: [
    {
      title: "Two right answers, one wrong average",
      text: "Imagine two identical cubes. Half the demonstrations reach left and half reach right. Suppose we score a single prediction by squaring each miss and adding them up. The **average** reach gets the best score, yet the gripper closes on empty air.",
      animation: AveragingFails,
    },
    {
      title: "Mix a real move with noise",
      text: "Mix an expert’s action with **noise**, a list of random numbers the same length as the action. The policy sees the scene, the mixture and how much noise we added. It learns to predict the arrow from action to noise. We call this **flow matching**.",
      animation: NoisePath,
    },
    {
      title: "Walk back from noise",
      text: "Start with random numbers. Take a small step against the predicted arrow and ask again. At first both reaches look likely. As noise fades, one usually becomes a better fit. These **flow steps** happen inside the computer. The arm receives the finished plan.",
      animation: FlowSampling,
    },
    {
      title: "Enough steps to commit",
      text: "In the two-cube example, one big step lands in the middle again. Several smaller steps give the policy time to pick a side. Extra steps cost time, and different policies need different amounts. Test how often the robot succeeds at each setting.",
      animation: StepCount,
    },
  ],
  edgeCases: [
    "A gripper closing on empty table does not always mean averaging. Here it usually meant the policy was not looking at the scene at all.",
    "Different demonstrations can produce the same mixture. The policy can still average their arrows, especially when there is a lot of noise.",
    "Papers disagree on which end is noise and which is the action. Mixing two conventions flips the direction the policy walks.",
    "A policy that is also given its previous action must keep that part clean between steps, or it drifts somewhere it never trained.",
  ],
  tips: [
    "Try a few step counts on the exact policy you will run; the best number varies.",
    "Keep the scene fixed and try two different starting points. Does each plan lead to a cube?",
    "One step behaves like plain averaging, which makes it a useful yardstick to compare against.",
  ],
  takeaway: "With flow matching, the policy refines random numbers into a plan that can lead to either cube.",
  related: ["40-action-spaces", "42-chunks-and-execution", "52-history-and-shortcuts", "92-measuring-failure"],
  lab: [
    { label: "Success and speed with different numbers of flow steps", href: "/lab#sampler" },
    { label: "Where the failing policies closed the gripper", href: "/lab#before-the-fix" },
  ],
  tryIt: ["flow-matching"],
});
