"use client";

import { useState } from "react";
import { Bar, Choices, Slider } from "./controls";

const count = new Intl.NumberFormat("en-US");

/** The caption is fixed in both tests. Only the way the pixels are prepared changes. */
const swapTests = [
  { right: 0.1, wrong: 1.18 },
  { right: 1.93, wrong: 1.89 },
];

export function ChanceTest() {
  const [choice, setChoice] = useState(0);
  const { right, wrong } = swapTests[choice];
  const gap = wrong - right;
  return (
    <>
      <p className="demo-question">Does swapping the picture surprise the model?</p>
      <p className="demo-note">
        Keep the caption fixed and score it with two pictures. A longer bar means greater surprise. Switch how the test prepares
        the pictures.
      </p>
      <Choices labels={["As in training", "Original check"]} selected={choice} change={setChoice} />
      <Bar label="Matching" share={right / 2} value={right.toFixed(2)} />
      <Bar label="Swapped" share={wrong / 2} value={wrong.toFixed(2)} tone="action" />
      <p className="demo-result" aria-live="polite">
        {wrong.toFixed(2)} − {right.toFixed(2)} = {gap.toFixed(2).replace("-", "−")}
      </p>
      <p className="demo-note">
        {choice === 0
          ? "The wrong picture makes the caption much more surprising. The model uses the image."
          : "The tiny gap gives little evidence that the model uses the picture. The original check scaled pixels differently from training."}
      </p>
    </>
  );
}

export function LookShare() {
  const [frames, setFrames] = useState(66);
  const demos = 1500;
  const examples = demos * frames;
  return (
    <>
      <p className="demo-question">How rare is the first move?</p>
      <p className="demo-note">
        The dot is the first frame of one demonstration, when the robot has to choose a direction. Each square is a later frame,
        when it can often follow the last move.
      </p>
      <svg className="demo-diagram" viewBox="0 0 280 118" aria-hidden="true">
        {Array.from({ length: frames }, (_, i) => {
          const x = 10 + (i % 20) * 13.7;
          const y = 11 + Math.floor(i / 20) * 24;
          return i === 0 ? (
            <circle key={i} cx={x} cy={y} r={6} fill="var(--vision)" />
          ) : (
            <rect
              key={i}
              x={x - 4.5}
              y={y - 4.5}
              width={9}
              height={9}
              rx={1.5}
              fill="var(--surface)"
              stroke="var(--text-muted)"
              strokeWidth={1.4}
            />
          );
        })}
      </svg>
      <Slider label="Frames per demonstration" value={frames} min={10} max={100} change={setFrames} />
      <div className="demo-result" aria-live="polite">
        <p>
          1,500 × {frames} = {count.format(examples)} frames
        </p>
        <p>
          1,500 ÷ {count.format(examples)} ≈ {((100 * demos) / examples).toFixed(1)}%
        </p>
      </div>
      <p className="demo-note">Longer recordings give us more frames, but the number of first moves stays at 1,500.</p>
    </>
  );
}

export function Repeat() {
  const [extra, setExtra] = useState(5);
  const early = 8 * (1 + extra);
  const total = 66 + 8 * extra;
  const share = early / total;
  return (
    <>
      <p className="demo-question">What happens when we repeat the first eight cards?</p>
      <p className="demo-note">Each row adds one copy of all eight early moments. The other 58 cards stay in the deck.</p>
      <svg className="demo-diagram" viewBox="0 0 280 124" aria-hidden="true" fill="var(--text-muted)" fontSize={15}>
        <text x={65} y={14} textAnchor="middle">
          Early · {early}
        </text>
        <text x={214} y={14} textAnchor="middle">
          Other · 58
        </text>
        {Array.from({ length: 72 }, (_, i) => (
          <rect
            key={i}
            x={7 + (i % 8) * 15}
            y={24 + Math.floor(i / 8) * 11}
            width={11}
            height={8}
            rx={1.5}
            stroke={i < early ? "var(--vision)" : "var(--border)"}
            fill={i < early ? "var(--vision)" : "none"}
          />
        ))}
        {Array.from({ length: 58 }, (_, i) => (
          <rect
            key={i}
            x={156 + (i % 8) * 15}
            y={24 + Math.floor(i / 8) * 11}
            width={11}
            height={8}
            rx={1.5}
            stroke="var(--text-muted)"
            fill="var(--surface)"
          />
        ))}
      </svg>
      <Slider label="Extra copies per early card" value={extra} min={0} max={8} change={setExtra} />
      <Bar label="Original" share={8 / 66} value="12%" />
      <Bar label="Now" share={share} value={Math.round(100 * share) + "%"} tone="vision" />
      <div className="demo-result" aria-live="polite">
        <p>
          8 × (1 + {extra}) = {early} early cards
        </p>
        <p>
          {early} ÷ {total} ≈ {Math.round(100 * share)}% of the deck
        </p>
      </div>
      <p className="demo-note">
        With the same amount of practice, extra copies leave less time for other moments, including recoveries.
      </p>
    </>
  );
}

const low = 0.00001;
const high = 0.0005;
const cosineShare = (progress: number) => (1 + Math.cos((Math.PI * progress) / 100)) / 2;
const rateY = (progress: number) => 112 - 96 * cosineShare(progress);
const schedule = Array.from({ length: 101 }, (_, i) => `${80 + 1.8 * i},${rateY(i).toFixed(2)}`).join(" ");

export function Stride() {
  const [progress, setProgress] = useState(50);
  const share = cosineShare(progress);
  const rate = low + (high - low) * share;
  const x = 80 + 1.8 * progress;
  return (
    <>
      <p className="demo-question">How quickly does the learning rate shrink?</p>
      <p className="demo-note">
        Start after the warm-up. The dot follows the learning rate from its maximum down to its minimum.
      </p>
      <svg className="demo-diagram" viewBox="0 0 286 146" aria-hidden="true" fill="var(--text-muted)" fontSize={15}>
        {[0, 50, 100].map((at) => (
          <g key={at}>
            <path d={`M80 ${rateY(at)}H260`} stroke="var(--border-strong)" strokeDasharray="3 4" />
            <text x={70} y={rateY(at) + 5} textAnchor="end">
              {[high, (low + high) / 2, low][at / 50]}
            </text>
            <text x={80 + 1.8 * at} y={138} textAnchor="middle">
              {at}%
            </text>
          </g>
        ))}
        <polyline points={schedule} stroke="var(--accent)" strokeWidth={3} fill="none" />
        <path d={`M80 ${rateY(progress)}H${x}V112`} stroke="var(--text-muted)" fill="none" />
        <circle cx={x} cy={rateY(progress)} r={7} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
      </svg>
      <Slider label="Slowdown completed" value={progress} min={0} max={100} unit="%" change={setProgress} />
      <div className="demo-result" aria-live="polite">
        <p>0.00001 + 0.00049 × {Number(share.toFixed(4))}</p>
        <p>
          {progress % 50 === 0 ? "=" : "≈"} {rate.toFixed(6)}
        </p>
      </div>
      <p className="demo-note">
        The cosine curve sets the fraction of the gap left above the minimum. Halfway through, exactly half the gap remains.
      </p>
    </>
  );
}

const trials = [100, 400, 1600];
const variance = 0.83 * 0.17 + 0.93 * 0.07;

export function Difference() {
  const [choice, setChoice] = useState(0);
  const n = trials[choice];
  const spread = Math.sqrt(variance / n);
  return (
    <>
      <p className="demo-question">How big is a ten-point gap?</p>
      <p className="demo-note">
        Keep the two success rates at 83% and 93%. Imagine testing each robot on a separate set of scenes. Choose how many
        attempts each gets.
      </p>
      <Choices labels={trials.map((v) => count.format(v) + " each")} selected={choice} change={setChoice} />
      <Bar label="Gap" share={1} value="10 points" />
      <Bar label="Spread" share={spread / 0.1} value={(spread * 100).toFixed(1) + " points"} tone="vision" />
      <p className="demo-note">
        Combine the two rates with their chances of failure. The sum is 0.83 × 0.17 + 0.93 × 0.07 = 0.2062.
      </p>
      <div className="demo-result" aria-live="polite">
        <p>
          √(0.2062 ÷ {count.format(n)}) ≈ {spread.toFixed(3)}
        </p>
        <p>10 points ≈ {(0.1 / spread).toFixed(1)} spreads</p>
      </div>
      <p className="demo-note">
        The spread estimates how much the gap varies by chance. Four times as many independent attempts halve it. For two robots
        tested on the same scenes, compare which scenes they disagree on.
      </p>
    </>
  );
}

// Looking down on the turntable, the arm waits at six o'clock. The clockwise
// distance starts at the shoot and ends at the arm.
export function Turn() {
  const [clockwise, setClockwise] = useState(250);
  const counter = 360 - clockwise;
  const shorter = Math.min(clockwise, counter);
  const angle = (clockwise * Math.PI) / 180;
  const x = 140 + 59 * Math.sin(angle);
  const y = 73 + 59 * Math.cos(angle);
  const direction = clockwise < counter ? "clockwise" : "counter-clockwise";
  const sweep = clockwise < counter ? 1 : 0;
  return (
    <>
      <p className="demo-question">Which button brings the shoot to the arm faster?</p>
      <p className="demo-note">
        Look down at the plant. Move the shoot around the stand. The solid arc shows the shorter turn.
      </p>
      <svg className="demo-diagram" viewBox="0 0 280 195" aria-hidden="true" fill="var(--text-muted)" fontSize={15}>
        <circle cx={140} cy={73} r={48} fill="var(--surface)" stroke="var(--border-strong)" strokeWidth={2} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 30} 140 73)`} d="M140 28v6" stroke="var(--border-strong)" strokeWidth={2} />
        ))}
        <circle cx={140} cy={73} r={59} stroke="var(--text-muted)" strokeDasharray="4 5" fill="none" />
        {shorter > 0 && <path d={`M${x} ${y}A59 59 0 0 ${sweep} 140 132`} fill="none" stroke="var(--accent)" strokeWidth={5} />}
        <g transform={`rotate(${-clockwise} 140 73)`} fill="var(--vision)">
          <path d="M140 73v59" stroke="var(--vision)" strokeWidth={4} />
          <path d="M140 111Q120 109 120 90Q139 91 140 111M140 101Q141 82 159 82Q159 99 140 101" />
        </g>
        <circle cx={140} cy={73} r={8} fill="var(--surface)" stroke="var(--vision)" strokeWidth={4} />
        <circle cx={x} cy={y} r={7} fill="var(--vision)" stroke="var(--surface)" strokeWidth={2} />
        <path
          d="M125 137v18h30v-18M140 155v13"
          stroke="var(--text)"
          fill="none"
          strokeWidth={5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <text x={140} y={189} textAnchor="middle">
          Robot arm
        </text>
        <text x={37} y={69} textAnchor="middle" fontSize={14}>
          Other way
        </text>
        <text x={37} y={89} textAnchor="middle" fontWeight={700}>
          {counter}°
        </text>
        <text x={243} y={69} textAnchor="middle" fontSize={14}>
          Clockwise
        </text>
        <text x={243} y={89} textAnchor="middle" fontWeight={700}>
          {clockwise}°
        </text>
      </svg>
      <Slider label="Clockwise turn" min={0} max={360} step={5} value={clockwise} unit="°" change={setClockwise} />
      <div className="demo-result" aria-live="polite">
        <p>
          360° − {clockwise}° = {counter}°
        </p>
        <p>
          {shorter === 0
            ? "The shoot already faces the arm."
            : shorter === 180
              ? "Both directions take 180°."
              : `Turn ${shorter}° ${direction}.`}
        </p>
      </div>
    </>
  );
}

export function Grammar() {
  const [top, setTop] = useState(50);
  const bottom = 70 - top;
  const allowed = 0.7;
  const topShare = top / 100 / allowed;
  const percent = (share: number) => Math.round(100 * share) + "%";
  const probability = (points: number) => Number((points / 100).toFixed(2));
  return (
    <>
      <p className="demo-question">Which word can follow “Cut(Rank(2,”?</p>
      <p className="demo-note">
        The instruction says “second from the top”. The model gives “the” a 30% chance. Split the remaining 70% between “top”
        and “bottom”.
      </p>
      <Slider label="Chance of “top”" min={0} max={70} step={5} value={top} unit="%" change={setTop} />
      <div className="grid grid-cols-[auto_1fr_1fr] items-center gap-x-3 gap-y-2 text-sm tabular-nums">
        <strong>Word</strong>
        <strong>Before</strong>
        <strong>After</strong>
        {[
          { word: "top", before: top / 100, after: topShare },
          { word: "the", before: 0.3, after: 0 },
          { word: "bottom", before: bottom / 100, after: 1 - topShare },
        ].map((token) => (
          <div key={token.word} className="contents">
            <span>{token.word}</span>
            {[token.before, token.after].map((share, i) => (
              <span key={i}>
                <span className="sr-only">{i === 0 ? "Before filtering " : "After filtering "}</span>
                {percent(share)}
                <span className="block h-2 rounded-sm bg-[var(--border)]" aria-hidden="true">
                  <span
                    className="block h-full rounded-sm"
                    style={{
                      width: percent(share),
                      backgroundColor: i === 0 ? "var(--language)" : "var(--action)",
                    }}
                  />
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="demo-result" aria-live="polite">
        <p>
          {probability(top)} + {probability(bottom)} = 0.7
        </p>
        <p>
          Top gets {probability(top)} ÷ 0.7 ≈ {topShare.toFixed(2)}
        </p>
        <p>
          Bottom gets {probability(bottom)} ÷ 0.7 ≈ {(1 - topShare).toFixed(2)}
        </p>
      </div>
      <p className="demo-note">
        The grammar rules out “the”.{" "}
        {top === bottom
          ? "The two legal words are equally likely."
          : top > bottom
            ? "The likelier word matches the instruction."
            : "The likelier word now points to the wrong shoot, even though it fits the grammar."}
      </p>
    </>
  );
}
