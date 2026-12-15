export const math = [
  {
    title: "Turning a pixel into a model input",
    formula: String.raw`\hat{x} = \frac{x / 255 - 0.5}{0.5}`,
    symbols: [
      [String.raw`x`, "the stored brightness, from 0 for black to 255 for white"],
      [String.raw`x / 255`, "the same brightness on a scale from 0 to 1"],
      [String.raw`0.5`, "the midpoint and half the width of that scale"],
      [String.raw`\hat{x}`, "the intended model input, from −1 for black to 1 for white"],
    ],
    metaphor: "The same temperature has different readings in Celsius and Fahrenheit. The model needs both paths to use the same scale.",
    example: String.raw`Start with a mid-grey pixel, $x = 128$.
The caption check divided by 255 first, giving $\frac{128/255 - 0.5}{0.5} \approx 0.004$.
Training skipped that division and got $\frac{128 - 0.5}{0.5} = 255$.
After the fix, both paths give about $0.004$.`,
  },
];
