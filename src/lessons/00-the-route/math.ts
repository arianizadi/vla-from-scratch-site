import { defineMath } from "../define";

export default defineMath([
  {
    title: "From lifts to a percentage",
    formula: String.raw`\hat p = \frac{k}{n}`,
    symbols: [
      ["k", "the number of successful lifts"],
      ["n", "the number of attempts, including misses"],
      [String.raw`\hat p`, "the fraction of attempts that succeeded"],
    ],
    metaphor: "Give each attempt one square on a strip. Colour in the successful ones. The share of the strip you coloured is the success rate.",
    example: String.raw`The arm lifts eight cubes. Write $k = 8$.
It also misses twice. Count those tries too, so $n = 8 + 2 = 10$.
Divide the lifts by all the tries. $\hat p = 8/10 = 0.8$.
For a percentage, multiply by 100. $0.8 \times 100 = 80$, so the score is $80\%$.`,
  },
  {
    title: "How precise is that score?",
    formula: String.raw`\text{margin} \approx 2\sqrt{\frac{\hat p\,(1-\hat p)}{n}}`,
    symbols: [
      [String.raw`\hat p`, "the measured success rate, written as a fraction"],
      ["n", "the number of independent attempts"],
      [String.raw`\text{margin}`, "about how far the estimate might be from the underlying rate"],
    ],
    metaphor: "A small set of tables might happen to be easy. A larger random sample gives a steadier estimate. This shortcut works best with plenty of successes and misses.",
    example: String.raw`On a larger test, 37 lifts in 50 tries give $\hat p = 37/50 = 0.74$.
The share of misses is $1 - 0.74 = 0.26$.
Multiply the two shares and divide by the number of tries. $0.74 \times 0.26 / 50 = 0.003848$.
Take the square root and double it. $2\sqrt{0.003848} \approx 0.12$.
Subtract and add that margin to get a rough range of $62\%$ to $86\%$. [Testing a robot fairly](/learn/90-closed-loop-evaluation) explains how to refine it.`,
  },
]);
