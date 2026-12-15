/** The maths behind the lesson, each with a picture and a worked example. */
export const math = [
  {
    title: "Why one answer averages two",
    formula: String.raw`\arg\min_{y}\; \tfrac{1}{2}(y - a_1)^2 + \tfrac{1}{2}(y - a_2)^2 = \frac{a_1 + a_2}{2}`,
    symbols: [
      [String.raw`y`, "the one action the policy outputs"],
      [String.raw`\arg\min_{y}`, "the output y that makes what follows as small as possible"],
      [String.raw`a_1`, "one correct action from the demonstrations"],
      [String.raw`a_2`, "another correct action, seen just as often"],
      [String.raw`(y - a_1)^2`, "squared error: how far off the output is, squared"],
    ],
    metaphor: "A referee who must stand in one spot to be closest, on average, to two players ends up halfway between them, where neither is.",
    example: String.raw`Cubes at $a_1 = -10$ cm and $a_2 = +10$ cm. Output $y = 0$ scores $\tfrac12(100) + \tfrac12(100) = 100$; output $y = -10$ scores $\tfrac12(0) + \tfrac12(400) = 200$. The middle wins, and the middle is empty table.`,
  },
  {
    title: "Mixing an action with noise",
    formula: String.raw`x_s = (1 - s)\,a + s\,\varepsilon, \qquad \text{target} = \varepsilon - a`,
    symbols: [
      [String.raw`a`, "a real action from a demonstration"],
      [String.raw`\varepsilon`, "random noise of the same size"],
      [String.raw`s`, "the noise level, from 0 (all action) to 1 (all noise)"],
      [String.raw`x_s`, "the blend the policy is shown"],
      [String.raw`\varepsilon - a`, "the arrow from this action to this noise"],
    ],
    metaphor: "Mark two points on a ruler. The mixture slides between them. The arrow from the first mark to the second stays the same.",
    example: String.raw`Take one action number $a = 2$ and a random number $\varepsilon = -1$.
At a noise level of $s = 0.25$, the mixture is $x_s = 0.75 \times 2 + 0.25 \times (-1) = 1.25$.
The arrow points three units left because $-1 - 2 = -3$.
At $s = 0.5$, the mixture is $0.5$. The arrow still points three units left.`,
  },
  {
    title: "Taking one flow step",
    formula: String.raw`x \leftarrow x - \Delta s \cdot v(x, s)`,
    symbols: [
      [String.raw`x`, "the current guess, starting from noise"],
      [String.raw`v(x, s)`, "the direction the policy predicts at that point and noise level"],
      [String.raw`\Delta s`, "one divided by the number of flow steps"],
    ],
    metaphor: "Walking home in fog by asking “which way is away from home?” at every corner, and going the other way.",
    example: String.raw`For a new example, start at $x = 1$ and suppose the policy predicts $v = -2$.
With four steps, each step uses $\Delta s = 1/4 = 0.25$.
Subtract a quarter of the prediction to get $1 - 0.25 \times (-2) = 1.5$.
Ask the policy for a fresh prediction at $1.5$ before taking the next step.`,
  },
];
