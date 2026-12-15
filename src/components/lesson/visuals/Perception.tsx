"use client";

import { useState } from "react";
import { Thing } from "@/animations/primitives/robot";
import { Slider } from "./controls";

const embedding = [
  [0.1, 0.4],
  [0.9, 0.2],
  [0.3, 0.7],
];

export function TokenLookup() {
  const [id, setId] = useState(2);
  const columns = "1fr 2fr 1fr";

  return (
    <>
      <p className="demo-question">Choose a token ID. Which row does the model copy?</p>
      <div className="demo-options" role="group" aria-label="Choose a token ID" style={{ display: "grid" }}>
        <div
          className="demo-note"
          style={{ display: "grid", gridTemplateColumns: columns, textAlign: "center" }}
          aria-hidden="true"
        >
          <span>ID</span>
          <span>Row</span>
          <span>Weight</span>
        </div>
        {embedding.map((row, index) => (
          <button
            key={index}
            type="button"
            aria-pressed={id === index}
            onClick={() => setId(index)}
            style={{
              display: "grid",
              gridTemplateColumns: columns,
              paddingInline: 0,
              gap: 0,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <span>
              <span className="sr-only">ID </span>
              {index}
            </span>
            <span>({row.join(", ")})</span>
            <span>
              <span className="sr-only">Weight </span>
              {Number(id === index)}
            </span>
          </button>
        ))}
      </div>
      <p className="demo-result" aria-live="polite">
        Row {id} = ({embedding[id].join(", ")})
      </p>
      <p className="demo-note">
        Counting starts at 0. The model copies the row with your ID. You get the same pair if you multiply that row by 1 and
        every other row by 0, then add them.
      </p>
    </>
  );
}

const words = ["pick", "up", "the", "red", "cube"];

export function AttentionShares() {
  const [score, setScore] = useState(2);
  const scores = [0.5, 0.1, 0.2, score, 1];
  const weights = scores.map(Math.exp);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const shares = weights.map((weight) => (100 * weight) / total);

  return (
    <>
      <p className="demo-question">How much attention does “cube” give “red”?</p>
      <Slider label="Match score for “red”" value={score} min={0} max={4} step={0.1} change={setScore} />
      <div className="grid grid-cols-[auto_auto_1fr_auto] items-center gap-x-3 gap-y-2 text-sm tabular-nums">
        <span>Word</span>
        <span>Score</span>
        <span className="col-span-2 text-right">Attention</span>
        {words.map((word, index) => (
          <div key={word} className={word === "red" ? "contents font-bold" : "contents"}>
            <span>{word}</span>
            <span className="text-right">{scores[index].toFixed(1)}</span>
            <span className="h-3 rounded-sm bg-[var(--border)]" aria-hidden="true">
              <span
                className="block h-full rounded-sm"
                style={{ width: `${shares[index]}%`, background: word === "red" ? "var(--language)" : "var(--text-muted)" }}
              />
            </span>
            <span className="text-right">{shares[index].toFixed(1)}%</span>
          </div>
        ))}
      </div>
      <p className="demo-result" aria-live="polite">
        {weights[3].toFixed(2)} ÷ {total.toFixed(2)} ≈ {shares[3].toFixed(1)}% for “red”
      </p>
      <p className="demo-note">
        Each score becomes a weight. For “red”, <i>e</i>
        <sup>{score.toFixed(1)}</sup> gives about {weights[3].toFixed(2)}. Divide by the total weight of all five words to get
        its share.
      </p>
    </>
  );
}

const frame = "/tutorial/frames/front_224.png";

export function PatchGrid() {
  const [size, setSize] = useState(16);
  const count = 224 / size;
  // Keep the zoom on the same pixel inside the red cube as the grid changes.
  const x = Math.floor(92 / size) * size;
  const y = Math.floor(178 / size) * size;

  return (
    <>
      <p className="demo-question">How many patches fit in a 224 × 224 picture?</p>
      <div className="demo-options" role="group" aria-label="Side length of each patch">
        {[8, 16, 32].map((side) => (
          <button key={side} type="button" aria-pressed={side === size} onClick={() => setSize(side)}>
            {side} px
          </button>
        ))}
      </div>
      <svg
        className="demo-diagram"
        viewBox="0 0 344 224"
        role="img"
        aria-label={`Robot camera image with ${count} rows and ${count} columns. One patch over the cube is magnified.`}
      >
        <image href={frame} width="224" height="224" />
        <g stroke="white" strokeWidth="0.8" opacity="0.58">
          {Array.from({ length: count - 1 }, (_, index) => {
            const edge = (index + 1) * size;
            return <path key={edge} d={`M${edge} 0v224M0 ${edge}h224`} />;
          })}
        </g>
        <path d={`M${x + size} ${y}L246 66M${x + size} ${y + size}L246 162`} stroke="var(--mark)" fill="none" />
        <rect x={x} y={y} width={size} height={size} fill="none" stroke="var(--mark)" strokeWidth="2.5" />
        <svg x="246" y="66" width="96" height="96" viewBox={`${x} ${y} ${size} ${size}`} overflow="hidden">
          <image href={frame} width="224" height="224" style={{ imageRendering: "pixelated" }} />
        </svg>
        <rect x="246" y="66" width="96" height="96" fill="none" stroke="var(--mark)" strokeWidth="2.5" />
        <g textAnchor="middle" fill="var(--text)" fontSize="18">
          <text x="294" y="53" fontWeight="650">
            1 patch
          </text>
          <text x="294" y="187">
            {size} × {size} px
          </text>
        </g>
      </svg>
      <div className="demo-result" aria-live="polite">
        <div>
          224 ÷ {size} = {count} per side
        </div>
        <div>
          {count} × {count} = {count * count} tokens
        </div>
      </div>
      <p className="demo-note">
        Each square gives one token. Halving the patch width doubles both the row and column counts, giving four times as many
        tokens.
      </p>
    </>
  );
}

const locations = ["top left", "top right", "bottom left", "bottom right"];

export function Pooling() {
  const [cube, setCube] = useState(0);
  const values = locations.map((_, index) => Number(index === cube));

  return (
    <>
      <p className="demo-question">Can the average tell where the cube is?</p>
      <p className="demo-note">Choose a square to move the cube. Its patch gets 1 and each empty patch gets 0.</p>
      <div
        className="demo-options"
        role="group"
        aria-label="Move the cube to a patch"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", width: "100%", maxWidth: 260, marginInline: "auto" }}
      >
        {locations.map((location, index) => (
          <button
            type="button"
            key={location}
            aria-pressed={cube === index}
            aria-label={`Move cube to ${location}`}
            onClick={() => setCube(index)}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 76 }}
          >
            {cube === index && (
              <svg className="anim anim-bare" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                <Thing kind="cube" x={20} y={37} size={34} tone="vision" />
              </svg>
            )}
            {values[index]}
          </button>
        ))}
      </div>
      <p className="demo-result" aria-live="polite">
        ({values.join(" + ")}) ÷ 4 = 0.25
      </p>
      <p className="demo-note">The 1 moves with the cube. The average stays at 0.25 because the sum is always 1.</p>
    </>
  );
}

const order = ["cube", "can", "nut"] as const;

export function GuessOrder() {
  const [kinds, setKinds] = useState(4);
  const lists = kinds * (kinds - 1) * (kinds - 2);

  return (
    <>
      <p className="demo-question">Could a blind guess get all three objects in order?</p>
      <Slider label="Kinds of object" value={kinds} min={3} max={6} change={setKinds} />
      <p className="demo-note">
        Guess from left to right. Each kind can appear only once, so each turn leaves one fewer choice.
      </p>
      <div className="grid grid-cols-3 gap-1 text-center text-sm">
        {order.map((kind, index) => (
          <div key={kind}>
            <svg className="anim anim-bare" width="100%" height="56" viewBox="0 0 80 56" aria-hidden="true">
              <Thing kind={kind} x={40} y={49} size={38} tone="vision" />
            </svg>
            <span className="sr-only">{kind}, </span>
            <strong>
              {kinds - index} {kinds - index === 1 ? "choice" : "choices"}
            </strong>
            <div className="mt-2 flex justify-center gap-1" aria-hidden="true">
              {Array.from({ length: kinds - index }, (_, i) => (
                <span key={i} className="size-2 rounded-full bg-[var(--accent)]" />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="demo-result" aria-live="polite">
        <div>
          {kinds} × {kinds - 1} × {kinds - 2} = {lists} orders
        </div>
        <div>Chance of a match = 1 in {lists}</div>
      </div>
      <p className="demo-note">
        Over 300 scenes, guessing would average 300 ÷ {lists} = {300 / lists} correct.
      </p>
    </>
  );
}
