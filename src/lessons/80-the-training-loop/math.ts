/** The cosine schedule below starts when warm-up ends. */
export const math = [
  {
    title: "A stride that shrinks on a plan",
    formula: String.raw`\eta(t) = \eta_{\min} + \tfrac{1}{2}\,(\eta_{\max} - \eta_{\min})\left(1 + \cos\frac{\pi t}{T}\right)`,
    symbols: [
      [String.raw`\eta(t)`, "the learning rate at step t after warm-up"],
      [String.raw`\eta_{\max}`, "the largest rate, reached at the end of warm-up"],
      [String.raw`\eta_{\min}`, "the smallest rate, reached at the end of the slowdown"],
      [String.raw`t`, "the number of updates since warm-up ended"],
      [String.raw`T`, "the planned number of updates after warm-up"],
      [String.raw`\cos`, "the cosine function gives the slowdown its smooth curve"],
      [String.raw`\pi`, "half a turn in radians, about 3.14"],
    ],
    metaphor: "Imagine easing a car into a parking space. A shorter approach means braking sooner.",
    example: String.raw`After warm-up the rate starts at $\eta_{\max} = 0.0005$ and ends at $\eta_{\min} = 0.00001$.
Halfway through the slowdown, $t/T = 1/2$ and $\cos(\pi/2) = 0$.
The rate is halfway between those limits, $0.00001 + \tfrac12 \times 0.00049 = 0.000255$.
Halving $T$ brings the midpoint twice as close to the end of warm-up.`,
  },
  {
    title: "The averaged copy",
    formula: String.raw`\bar w \leftarrow d\,\bar w + (1 - d)\,w`,
    symbols: [
      [String.raw`\bar w`, "the averaged copy of one weight"],
      [String.raw`w`, "the trained weight right after this step"],
      [String.raw`d`, "the fraction of the previous average to keep"],
    ],
    metaphor: "Think of two runners. The second closes part of the gap on each step, so a sudden burst from the leader barely changes the follower’s pace.",
    example: String.raw`Suppose the old average is $\bar w = 1$ and the latest trained weight is $w = 2$.
Choose $d = 0.9$ to keep 90% of the old average.
The new average is $0.9 \times 1 + 0.1 \times 2 = 1.1$.
It moved only $0.1$ toward the new weight.`,
  },
];
