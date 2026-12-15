import { defineLesson } from "../define";
import { CheckpointPair } from "./animations/CheckpointPair";
import { Downhill } from "./animations/Downhill";
import { EmaSmoothing } from "./animations/EmaSmoothing";
import { ScheduleCurves } from "./animations/ScheduleCurves";
import { StrideSize } from "./animations/StrideSize";

export default defineLesson({
  slug: "80-the-training-loop",
  idea: "Each training step uses a group of recorded examples to adjust the model’s predictions, and we can test each saved copy on the arm.",
  beats: [
    {
      title: "Which way lowers the error?",
      text: "Take a [red cube demonstration](/learn/70-demonstrations). [Flow matching](/learn/41-flow-matching) mixes the recorded moves with noise. The model predicts the direction from those moves toward the noise. Its error is the **loss**. On this hill, height shows the loss as one adjustable number, a **weight**, changes.",
      animation: Downhill,
    },
    {
      title: "How big a step?",
      text: "The **gradient** points uphill, toward greater loss. A small step the other way can lower it. The **learning rate** sets the size of that step. Too large, and we can overshoot the valley. Too small, and training may end before the model learns to aim.",
      animation: StrideSize,
    },
    {
      title: "Why the training plan matters",
      text: "We start with a brief **warm-up**, increasing the learning rate. Then we gradually reduce it. The planned length of training sets the pace. A shorter plan starts slowing down earlier, sometimes before the robot has learned to find the cube.",
      animation: ScheduleCurves,
    },
    {
      title: "Keep a steadier copy",
      text: "One group of practice cards might contain more easy grasps than the next. That can make the weights jump around. A **moving average** keeps a second copy. After each update it moves partway toward the latest trained weights, smoothing out those jumps.",
      animation: EmaSmoothing,
    },
    {
      title: "Save both, test both",
      text: "A **checkpoint** saves the state of training, including both copies of the weights. Give each copy the same unfamiliar scenes and let it control the arm. At one checkpoint, the trained copy succeeded 4% of the time and the averaged copy 36%. Later the gap narrowed.",
      animation: CheckpointPair,
    },
    {
      title: "Count the updates",
      text: "Drawing one card counts as one **sample**, even if we’ve seen it before. A **batch** groups cards for a single update to the trainable weights. Our run used 64 cards per batch. A million samples gave 15,625 updates without collecting another grasp.",
    },
  ],
  edgeCases: [
    "Even a nearly flat loss can hide a jump in [successful grasps](/learn/91-loss-is-not-success).",
    "Changing a run's planned length halfway changes its stride too, because the slowdown is computed from the total.",
    "Two scores for the same save point may come from the two copies. Always note which copy was tested.",
    "A few points between checkpoints can come from chance. The same weights can score differently on fresh layouts.",
    "A run judged too early looks like a failed design: the skill of looking at the scene can arrive late and fast.",
  ],
  tips: [
    "Decide the run's length first; the stride plan follows from it.",
    "Judge a design only after a run as long as one that worked.",
    "Keep the averaged copy at every save point and test both copies.",
    "If the loss never falls, check the training process. Compare grasp success on the same scenes before ranking the models.",
  ],
  takeaway: "Each batch gives the model one chance to improve, and testing both saved copies shows which one grasps the object more often.",
  related: ["13-training-a-language-model", "41-flow-matching", "71-how-much-data-and-training", "81-surviving-long-runs", "91-loss-is-not-success"],
  lab: [{ label: "Final checkpoints, trained and averaged weights", href: "/lab#final-checkpoints" }],
  tryIt: ["training-step"],
});
