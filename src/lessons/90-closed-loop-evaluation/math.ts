/**
 * The maths behind the lesson, each piece with a picture and a worked example.
 * Rendered by the lesson page when present; not imported by lesson.ts.
 */

export const math = [
  {
    title: "A range instead of one number",
    formula: String.raw`\hat p \pm 1.96 \sqrt{\frac{\hat p\,(1-\hat p)}{n}}`,
    symbols: [
      [String.raw`\hat p`, "the measured success rate"],
      [String.raw`n`, "how many attempts"],
      [String.raw`1.96`, "the multiplier for an approximate 95% interval"],
    ],
    metaphor: "Picture repeating the test on many new batches. With enough successes and misses, roughly 95 in 100 intervals would cover the underlying rate.",
    example: String.raw`The robot lifts the cube in 93 of 100 tries. The success rate is $0.93$ and the miss rate is $0.07$.
The estimated spread is $\sqrt{0.93 \times 0.07 / 100} \approx 0.026$.
For a rough 95% interval, multiply the spread by $1.96$. The margin is about $0.05$.
That puts the range at about $88\%$ to $98\%$. A second score of $96$ in $100$ tries could easily come from the same policy.
A more reliable method near the extremes, the Wilson interval, gives about $86\%$ to $97\%$ here.`,
  },
  {
    title: "Is a gap bigger than the wobble?",
    formula: String.raw`\text{spread of the gap} \approx \sqrt{\frac{p_1(1-p_1) + p_2(1-p_2)}{n}}`,
    symbols: [
      [String.raw`p_1`, "the first policy's measured success rate"],
      [String.raw`p_2`, "the second policy's measured success rate"],
      [String.raw`n`, "attempts per policy"],
      [String.raw`\text{spread of the gap}`, "how much the difference between two readings wobbles by chance"],
    ],
    metaphor: "Two people on wobbly scales: to say who is heavier, the difference must be bigger than both wobbles combined.",
    example: String.raw`For $83$ and $93$ out of $100$: $\sqrt{(0.83 \times 0.17 + 0.93 \times 0.07)/100} \approx 0.045$. The gap of $0.10$ is about $2.2$ spreads: probably real, even though the two intervals overlap.`,
  },
];
