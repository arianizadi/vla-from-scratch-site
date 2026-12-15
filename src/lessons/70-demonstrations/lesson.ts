import { defineLesson } from "../define";
import { Bump } from "./animations/Bump";
import { ExpertPeeks } from "./animations/ExpertPeeks";
import { RecordEpisode } from "./animations/RecordEpisode";
import { SlidingWindow } from "./animations/SlidingWindow";

export default defineLesson({
  slug: "70-demonstrations",
  idea: "One recorded grasp gives the robot many chances to learn which move fits the instruction, the camera view and the position of its arm.",
  beats: [
    {
      title: "Record one successful grasp",
      text: "“Pick up the red cube.” A teacher reaches, closes the gripper and lifts. A **demonstration** records that successful attempt. The instruction stays the same throughout. At each moment we save both camera views, the arm’s position, the gripper opening and the teacher’s next command.",
      animation: RecordEpisode,
    },
    {
      title: "How does the teacher find the cube?",
      text: "Our **scripted expert** is a program that reads the cube’s exact position from the simulator. The robot has to find it in the images. We vary the teacher’s speed and aim slightly so the robot sees several ways to make a good grasp.",
      animation: ExpertPeeks,
    },
    {
      title: "One grasp, many practice cards",
      text: "Pause the recording before the gripper closes. On the front of a practice card, put the instruction, pictures and arm state. On the back, put the next [15 commands](/learn/42-chunks-and-execution). This card is a **window**. Each recorded moment starts a new one.",
      animation: SlidingWindow,
    },
    {
      title: "Show the robot how to recover",
      text: "Slide the red cube sideways during a reach. A teacher following the original plan closes on empty space. A teacher that looks again can turn back. Recording that correction gives the robot an example of [how to recover](/learn/103-case-self-correction).",
      animation: Bump,
    },
    {
      title: "Same table, different request",
      text: "Leave the cube and the green can in place. Ask for the cube, then record a second demonstration asking for the can. The opening pictures match, but the correct reaches differ. Only the [instruction](/learn/51-language-conditioning) tells the robot which reach to copy.",
    },
  ],
  edgeCases: [
    "A failed demonstration is quietly dropped, so an expert that struggles on hard scenes leaves you mostly easy ones.",
    "The expert sees what the robot cannot. A move that depends on that hidden knowledge cannot be copied from pictures alone.",
    "Near the end, fewer than 15 commands remain. We fill the empty spaces with copies of the last command and skip those copies when scoring the prediction.",
    "An expert that never makes mistakes never shows how to fix one.",
  ],
  tips: [
    "Cover the instruction on both cards. If you can still tell which object to aim for, look for another clue the robot could use.",
    "Check which scenes the teacher struggled with. The successful recordings may leave out the hardest examples.",
    "Decide on purpose what varies between runs: start pose, object places, bumps.",
    "Keep the scenes you test on separate from the scenes you train on.",
  ],
  takeaway: "A robot can only copy what its demonstrations show, so put every situation you want it to handle into them.",
  related: ["71-how-much-data-and-training", "72-which-demonstrations-teach", "42-chunks-and-execution", "43-imitation-learning"],
  lab: [
    { label: "The scripted expert and how often it succeeds", href: "/lab#task" },
    { label: "What each demonstration set contains", href: "/lab#demonstrations" },
  ],
  tryIt: ["pipeline", "disturbance"],
});
