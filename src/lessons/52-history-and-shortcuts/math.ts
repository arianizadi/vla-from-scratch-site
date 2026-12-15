/** The maths behind the lesson, each with a picture and a worked example. */
export const math = [
  {
    title: "The keep-going guess",
    formula: String.raw`\hat{a}_t = a_{t-1} + (a_{t-1} - a_{t-2})`,
    symbols: [
      [String.raw`a_{t-1}`, "the action one step earlier"],
      [String.raw`\hat{a}_t`, "the guess for the action at step t"],
      [String.raw`a_{t-1} - a_{t-2}`, "the last change: how far the previous step moved"],
    ],
    metaphor: "Catching a ball by assuming it keeps flying the way it was flying.",
    example: String.raw`If the gripper's target went from $100$ mm to $124$ mm on the last step, the guess for the next is $124 + 24 = 148$ mm. On a smooth reach that is almost exactly right, and no camera was used.`,
  },
  {
    title: "How few examples reward looking",
    formula: String.raw`\text{share} = \frac{\text{demos}}{\text{examples}}`,
    symbols: [
      [String.raw`\text{demos}`, "how many demonstrations, each with one first step"],
      [String.raw`\text{examples}`, "how many training examples, one per frame"],
    ],
    metaphor: "A test where only the first question of each page needs reading; the rest can be answered by copying the line above.",
    example: String.raw`Each demonstration has one first move. With 1,500 demonstrations, we get $1{,}500$ first moves.
Each demonstration contributes about 66 examples. Together that makes $1{,}500 \times 66 = 99{,}000$ examples.
Divide first moves by all examples. $1{,}500 / 99{,}000 \approx 0.015$.
Only about $1.5\%$ of the examples force a decision from the starting scene.`,
  },
];
