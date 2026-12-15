"use client";

import { useState } from "react";
import { loss, slope, valleyPath } from "@/lessons/80-the-training-loop/animations/valley";
import { Choices, Slider } from "./controls";

// Keep the equations short enough to read beside a diagram on a phone.
const decimal = (value: number, places = 2) => String(Number(value.toFixed(places))).replace("-", "−");
const count = new Intl.NumberFormat("en-US");

const probabilityX = (percent: number) => 30 + 2.24 * percent;
const surpriseY = (value: number) => 112 - 20 * value;
const surpriseCurve = Array.from({ length: 100 }, (_, index) => {
  const p = index + 1;
  return `${index === 0 ? "M" : "L"}${probabilityX(p).toFixed(2)} ${surpriseY(-Math.log(p / 100)).toFixed(2)}`;
}).join(" ");

export function Loss() {
  const [chance, setChance] = useState(50);
  const p = chance / 100;
  const surprise = -Math.log(p);
  const x = probabilityX(chance);
  const y = surpriseY(surprise);
  return (
    <>
      <p className="demo-question">How surprised is the model by “cube”?</p>
      <p className="demo-note">The model reads “pick up the red”. Set the chance it gives the next word, “cube”.</p>
      <svg className="demo-diagram" viewBox="0 0 280 146" aria-hidden="true" fontSize={14} fill="var(--text-muted)">
        <text x={62} y={16}>
          Surprise
        </text>
        {[0, 2, 4].map((tick) => (
          <g key={tick}>
            <path d={`M30 ${surpriseY(tick)}H254`} stroke="var(--border-strong)" opacity={0.6} />
            <text x={20} y={surpriseY(tick) + 5} textAnchor="end">
              {tick}
            </text>
          </g>
        ))}
        {[1, 50, 100].map((tick) => (
          <text key={tick} x={probabilityX(tick)} y={135} textAnchor="middle">
            {tick}%
          </text>
        ))}
        <path d={`M30 ${y}H${x}V112`} fill="none" stroke="var(--text-muted)" strokeDasharray="3 3" />
        <path d={surpriseCurve} fill="none" stroke="var(--accent)" strokeWidth={3} />
        <circle cx={x} cy={y} r={6} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
      </svg>
      <Slider label="Chance of “cube”" min={1} max={100} value={chance} change={setChance} unit="%" />
      <p className="demo-result" aria-live="polite">
        −log({decimal(p)}) {chance === 100 ? "=" : "≈"} {decimal(surprise)}
      </p>
      <p className="demo-note">
        {chance === 100
          ? "A certain prediction costs zero when correct."
          : "A low chance makes the right word a bigger surprise."}{" "}
        The loss averages these surprises across the words we score.
      </p>
    </>
  );
}

const weightX = (w: number) => 140 + 42 * w;
const lossY = (error: number) => 110 - error * 11.5;
const valley = valleyPath(weightX, lossY, 2.9, 80);
const initial = 2;

export function Descent() {
  const [rate, setRate] = useState(0.1);
  const next = initial - rate * slope(initial);
  const verdict =
    rate === 0
      ? "The weight stayed put."
      : rate === 0.5
        ? "One step reached the bottom."
        : rate === 1
          ? "The step landed equally far from zero on the other side."
          : rate > 1
            ? "The step overshot so far that the loss rose."
            : rate > 0.5
              ? "The step crossed zero but still lowered the loss."
              : "The step moved closer to the bottom.";
  return (
    <>
      <p className="demo-question">How far should the weight move?</p>
      <p className="demo-note">
        Start at 2 on this toy hill. The slope is 4. The ring marks the start and the dot shows where one step lands.
      </p>
      <svg className="demo-diagram" viewBox="0 0 280 144" aria-hidden="true" fontSize={14} fill="var(--text-muted)">
        <text x={140} y={16} textAnchor="middle">
          Loss = weight²
        </text>
        <path d="M14 110H266M14 64H266" stroke="var(--border-strong)" strokeDasharray="4 4" />
        <path d={valley} stroke="var(--text-muted)" strokeWidth={2} fill="none" />
        {[-2, 0, 2].map((tick) => (
          <text key={tick} x={weightX(tick)} y={135} textAnchor="middle">
            {decimal(tick)}
          </text>
        ))}
        <circle
          cx={weightX(initial)}
          cy={lossY(loss(initial))}
          r={8}
          fill="var(--surface)"
          stroke="var(--text)"
          strokeWidth={2}
        />
        <path d={`M${weightX(next)} ${lossY(loss(next))}V110`} stroke="var(--accent)" strokeDasharray="3 3" />
        <circle
          cx={weightX(next)}
          cy={lossY(loss(next))}
          r={6}
          fill="var(--accent)"
          stroke="var(--surface)"
          strokeWidth={1.5}
        />
      </svg>
      <Slider label="Learning rate" min={0} max={1.2} step={0.05} value={rate} change={setRate} />
      <div className="demo-result" aria-live="polite">
        <p>
          2 − {decimal(rate)} × 4 = {decimal(next)}
        </p>
        <p>Loss goes from 4 to {decimal(loss(next))}.</p>
      </div>
      <p className="demo-note">{verdict} Try 0.5 and 1.1 to compare.</p>
    </>
  );
}

// Rounded dataset sizes match the two worked examples in lesson 71.
const cards = [263_000, 99_000];

export function Passes() {
  const [collection, setCollection] = useState(0);
  const [millions, setMillions] = useState(5);
  const samples = millions * 1_000_000;
  const windows = cards[collection];
  const passes = samples / windows;
  return (
    <>
      <p className="demo-question">How often does the robot see each example?</p>
      <Choices labels={["4,000 demonstrations", "1,500 demonstrations"]} selected={collection} change={setCollection} />
      <p className="demo-note">
        This gives about {count.format(windows)} practice cards. Each filled square is one pass through the cards.
      </p>
      <svg className="demo-diagram" viewBox="0 0 280 119" aria-hidden="true" fontSize={14} fill="var(--text-muted)">
        {Array.from({ length: 60 }, (_, i) => {
          const share = Math.max(0, Math.min(passes - i, 1));
          return (
            <g key={i} transform={`translate(${(i % 10) * 23 + 3} ${Math.floor(i / 10) * 20 + 1})`}>
              <rect width={18} height={16} rx={3} stroke="var(--border-strong)" fill="var(--surface)" />
              <rect width={18 * share} height={16} rx={3} fill="var(--accent)" />
              {i % 10 === 9 ? (
                <text x={56} y={13} textAnchor="end">
                  {i + 1}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      <Slider label="Cards drawn" min={0.5} max={5} step={0.5} value={millions} unit=" million" change={setMillions} />
      <div className="demo-result" aria-live="polite">
        <p>
          {count.format(samples)} ÷ {count.format(windows)}
        </p>
        <p>≈ {passes.toFixed(1)} passes</p>
      </div>
      <p className="demo-note">
        Keep the draw count fixed and switch datasets. Fewer demonstrations mean more repeats of each card.
      </p>
    </>
  );
}

export function Averaging() {
  const [keep, setKeep] = useState(90);
  const d = keep / 100;
  const average = d * 1 + (1 - d) * 2;
  const x = 20 + (average - 1) * 240;
  return (
    <>
      <p className="demo-question">How much of a sudden change gets through?</p>
      <p className="demo-note">
        The old average is 1. The trained weight jumps to 2. Choose how much of the old average to keep.
      </p>
      <svg className="demo-diagram" viewBox="0 0 280 92" aria-hidden="true" fontSize={14} fill="var(--text-muted)">
        <text x={Math.min(226, Math.max(54, x))} y={17} textAnchor="middle" fontWeight={700} fill="var(--accent)">
          New {decimal(average)}
        </text>
        <path d="M20 43H260" stroke="var(--border-strong)" strokeWidth={3} strokeLinecap="round" />
        <path d={`M20 43H${x}`} stroke="var(--accent)" strokeWidth={4} strokeLinecap="round" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${20 + i * 24} 37v12`} stroke="var(--text-muted)" strokeWidth={1.5} />
        ))}
        <circle cx={x} cy={43} r={8} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
        <text x={12} y={77}>
          Old average 1
        </text>
        <text x={268} y={77} textAnchor="end">
          Trained 2
        </text>
      </svg>
      <Slider label="Keep from the old average" value={keep} min={0} max={100} unit="%" change={setKeep} />
      <p className="demo-result" aria-live="polite">
        {decimal(d)} × 1 + {decimal(1 - d)} × 2 = {decimal(average)}
      </p>
      <p className="demo-note">
        {keep === 100
          ? "Keeping everything freezes the average."
          : keep === 0
            ? "Keeping nothing copies the new weight exactly."
            : `The average moves ${100 - keep}% of the way toward the new weight.`}
      </p>
    </>
  );
}

export function Pixel() {
  const [pixel, setPixel] = useState(128);
  const normal = (pixel / 255 - 0.5) / 0.5;
  const skipped = (pixel - 0.5) / 0.5;
  const x = 12 + (256 * pixel) / 255;
  return (
    <>
      <p className="demo-question">Can the same pixel give two answers?</p>
      <svg className="demo-diagram" viewBox="0 0 280 98" aria-hidden="true" fontSize={14} fill="var(--text-muted)">
        <rect
          x={Math.min(236, Math.max(4, x - 20))}
          y={2}
          width={40}
          height={34}
          rx={5}
          stroke="var(--border-strong)"
          fill={`rgb(${pixel} ${pixel} ${pixel})`}
        />
        <path d={`M${x} 52l-6 -9h12z`} fill="var(--accent)" />
        {Array.from({ length: 32 }, (_, i) => (
          <rect key={i} x={12 + 8 * i} y={56} width={8} height={15} fill={`hsl(0 0% ${(100 * i) / 31}%)`} />
        ))}
        <rect x={12} y={56} width={256} height={15} fill="none" stroke="var(--border-strong)" />
        <text x={12} y={92}>
          Black · 0
        </text>
        <text x={268} y={92} textAnchor="end">
          White · 255
        </text>
      </svg>
      <Slider label="Pixel brightness" value={pixel} min={0} max={255} change={setPixel} />
      <div aria-live="polite" className="grid gap-2">
        <div>
          <p className="demo-note">With the division</p>
          <p className="demo-result">
            ({pixel} ÷ 255 − 0.5) ÷ 0.5 {pixel === 0 || pixel === 255 ? "=" : "≈"} {decimal(normal, 3)}
          </p>
        </div>
        <div>
          <p className="demo-note">Skipping the division</p>
          <p className="demo-result">
            ({pixel} − 0.5) ÷ 0.5 = {decimal(skipped)}
          </p>
        </div>
      </div>
      <p className="demo-note">
        {pixel === 0
          ? "Black gives −1 on both paths. Check another shade to reveal the mistake."
          : "Dividing by 255 first keeps the input between −1 and 1. Try black to see why one test can miss this mistake."}
      </p>
    </>
  );
}
