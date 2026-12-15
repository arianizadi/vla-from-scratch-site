"use client";

import { useState } from "react";
import { Bar, Choices, Slider } from "./controls";

const rows = [
  [0.1, 0.4],
  [0.9, 0.2],
  [0.3, 0.7],
];

export function OneHot() {
  const [id, choose] = useState(2);
  const switches = rows.map((_, i) => Number(i === id));
  const products = rows.map((row, i) => row.map((number) => number * switches[i]));
  const sum = rows[0].map((_, col) => products.reduce((total, pair) => total + pair[col], 0));

  return (
    <>
      <p className="demo-question">What does a single 1 let through?</p>
      <Choices labels={["ID 0", "ID 1", "ID 2"]} selected={id} change={choose} />
      <div className="grid max-w-sm grid-cols-[auto_1fr_auto] items-center gap-2 text-center tabular-nums">
        {rows.map((row, i) => (
          <div key={i} className={i === id ? "contents font-bold" : "contents"}>
            <span
              className="grid size-8 place-items-center rounded-md"
              style={{
                background: i === id ? "var(--accent)" : "var(--surface)",
                color: i === id ? "var(--on-accent)" : "var(--text-muted)",
              }}
            >
              {switches[i]}
            </span>
            <span>× ({row.join(", ")})</span>
            <span>= ({products[i].join(", ")})</span>
          </div>
        ))}
      </div>
      <p className="demo-result" aria-live="polite">
        ({switches.join(", ")}) gives ({sum.join(", ")})
      </p>
      <p className="demo-note">
        Read down the right side and add the pairs. Only the row multiplied by 1 contributes to the sum.
      </p>
    </>
  );
}

export function AttentionValues() {
  const [percent, setPercent] = useState(75);
  const first = (4 * percent) / 100;
  const second = (8 * (100 - percent)) / 100;

  return (
    <>
      <p className="demo-question">How do two words share a reply?</p>
      <p className="demo-note">
        The first word offers (4, 0). The second offers (0, 8). Give more attention to either word and watch its contribution
        grow.
      </p>
      <Slider label="First word’s share" value={percent} min={0} max={100} step={5} unit="%" change={setPercent} />
      <Bar label="First" share={first / 8} value={`${percent / 100} × 4 = ${first}`} />
      <Bar label="Second" share={second / 8} value={`${(100 - percent) / 100} × 8 = ${second}`} tone="vision" />
      <p className="demo-result" aria-live="polite">
        ({first}, 0) + (0, {second}) = ({first}, {second})
      </p>
      <p className="demo-note">
        The second word gets the remaining {100 - percent}%. Both bars use the same scale, from 0 to 8.
      </p>
    </>
  );
}

// Tenths keep the additions and the lengths of the stacked strips in sync.
const updates = [
  [3, 6],
  [3, 0],
  [2, 3],
];
const tones = ["var(--accent)", "var(--vision)", "var(--action)"];

export function Residual() {
  const [step, setStep] = useState(2);
  const active = updates.slice(0, step + 1);
  const totals = [0, 1].map((col) => active.reduce((sum, pair) => sum + pair[col], 0) / 10);

  return (
    <>
      <p className="demo-question">What stays in the word’s notes?</p>
      <Choices labels={["Start", "Attention", "Both updates"]} selected={step} change={setStep} />
      {totals.map((total, col) => (
        <div key={col} className="grid gap-1 tabular-nums">
          <span className="flex flex-wrap justify-between gap-x-2">
            <span>{col === 0 ? "First" : "Second"} number</span>
            <strong>
              {active.map((pair) => (pair[col] / 10).toFixed(1)).join(" + ")} = {total}
            </strong>
          </span>
          <div className="flex h-5 overflow-hidden rounded-sm bg-[var(--border)]" aria-hidden="true">
            {active.map((pair, i) => (
              <span key={i} style={{ width: `${pair[col] * 10}%`, background: tones[i] }} />
            ))}
          </div>
        </div>
      ))}
      <p className="demo-result" aria-live="polite">
        Running notes = ({totals.join(", ")})
      </p>
      <p className="demo-note">
        {step === 0 && "The word starts with two numbers. Follow the left end of each bar as you add the updates."}
        {step === 1 && "Attention adds (0.3, 0). Only the first number changes."}
        {step === 2 &&
          "Attention adds (0.3, 0), then the feed-forward network adds (0.2, 0.3). The original numbers are still at the left of both bars."}
      </p>
    </>
  );
}

const places = [
  [3, 5],
  [13, 15],
  [3, 4],
];

export function Gap() {
  const [choice, choose] = useState(0);
  const [m, n] = places[choice];
  const gap = n - m;
  const degrees = -180 / Math.PI;

  return (
    <>
      <p className="demo-question">Does moving both words change the match?</p>
      <Choices labels={places.map((pair) => pair.join(", "))} selected={choice} change={choose} />
      <svg className="demo-diagram" viewBox="-146 -105 292 210" aria-hidden="true" style={{ maxWidth: 350 }}>
        <circle r="72" fill="var(--surface)" stroke="var(--border-strong)" />
        <path d="M-78 0H78M0 -78V78" stroke="var(--border)" />
        <path
          transform={`rotate(${m * degrees})`}
          d={`M0 0H46A46 46 0 0 0 ${46 * Math.cos(gap)} ${-46 * Math.sin(gap)}Z`}
          fill="var(--mark)"
          fillOpacity="0.6"
        />
        {[m, n].map((place, i) => (
          <g key={place}>
            <path d="M0 -2.5H57V-8L73 0L57 8V2.5H0Z" transform={`rotate(${place * degrees})`} fill={tones[i]} />
            <text
              x={92 * Math.cos(place)}
              y={-92 * Math.sin(place) + 5}
              textAnchor="middle"
              fontWeight="700"
              fontSize="18"
              fill="var(--text)"
            >
              {place}
            </text>
          </g>
        ))}
        <circle r="4" fill="var(--text)" />
      </svg>
      <div className="demo-result" aria-live="polite">
        <div>
          Gap = {n} − {m} = {gap}
        </div>
        <div>
          Match = cos({gap}) ≈ {Math.cos(gap).toFixed(2).replace("-", "−")}
        </div>
      </div>
      <p className="demo-note">
        Both arrows start pointing right and turn one radian per place. The shaded angle sets their match. Try moving both words
        ten places, then bring them closer together.
      </p>
    </>
  );
}

const words = ["red", "green", "blue", "small"];
const chances = [644, 237, 87, 32];

export function Cutoff() {
  const [cutoff, setCutoff] = useState(0.9);
  // Work in thousandths so the last word brings the total to exactly one.
  let kept = 0;
  let mass = 0;
  while (kept < chances.length && mass < Math.round(cutoff * 1000)) {
    mass += chances[kept];
    kept += 1;
  }
  const normalised = chances.map((chance, i) => (i < kept ? chance / mass : 0));

  return (
    <>
      <p className="demo-question">Which words make the shortlist?</p>
      <Slider label="Cut-off" min={0.5} max={1} step={0.01} value={cutoff} change={setCutoff} />
      <div className="grid grid-cols-[auto_auto_1fr_auto] items-center gap-x-2 gap-y-2 tabular-nums">
        <span>Word</span>
        <span>Before</span>
        <span className="col-span-2 text-right">After</span>
        {words.map((word, i) => (
          <div className="contents" key={word}>
            <span>{i < kept ? word : <s>{word}</s>}</span>
            <span className="text-right">{(chances[i] / 1000).toFixed(3)}</span>
            <span className="h-3 rounded-sm bg-[var(--border)]" aria-hidden="true">
              <span className="block h-full rounded-sm bg-[var(--accent)]" style={{ width: `${100 * normalised[i]}%` }} />
            </span>
            <strong className="text-right">{normalised[i].toFixed(3)}</strong>
          </div>
        ))}
      </div>
      <div className="demo-result" aria-live="polite">
        <div>Keep {kept} of 4 words</div>
        <div>
          0.644 ÷ {mass / 1000} ≈ {normalised[0].toFixed(3)} for “red”
        </div>
      </div>
      <p className="demo-note">
        Add the most likely words until their chances reach the cut-off.
        {kept > 1 &&
          ` ${chances
            .slice(0, kept)
            .map((p) => p / 1000)
            .join(" + ")} = ${mass / 1000}.`}{" "}
        Divide each kept chance by {mass / 1000} so the new chances add up to 1.
      </p>
    </>
  );
}

const presets = [
  { prompt: 3, count: 5 },
  { prompt: 270, count: 28 },
];
const number = new Intl.NumberFormat("en-US");

export function CacheSavings() {
  const [example, change] = useState(presets[0]);
  const { prompt, count } = example;
  const repeated = count * prompt;
  const previous = (count * (count - 1)) / 2;
  const full = repeated + previous;
  const cached = prompt + count - 1;

  return (
    <>
      <p className="demo-question">How much work can the model skip?</p>
      <Choices
        labels={["Short prompt", "Caption"]}
        selected={presets.findIndex((p) => p.prompt === prompt)}
        change={(i) => change(presets[i])}
      />
      <Slider label="New tokens" value={count} min={1} max={28} change={(n) => change({ prompt, count: n })} />
      <Bar label="Reread" share={1} value={number.format(full)} />
      <Bar label="Cache" share={cached / full} value={number.format(cached)} tone="vision" />
      <div className="demo-result" aria-live="polite">
        <div>
          {number.format(repeated)} + {previous} = {number.format(full)} passes
        </div>
        <div>
          {prompt} + {count - 1} = {cached} with a cache
        </div>
      </div>
      <p className="demo-note">
        The prompt has {prompt} tokens. Reading it {count === 1 ? "once" : `${count} times`} costs {number.format(repeated)}{" "}
        passes, plus {previous} for earlier outputs. A cache reads the prompt once, then only the newest token on each later
        pass.
      </p>
    </>
  );
}
