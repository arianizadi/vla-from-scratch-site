"use client";

import { useState } from "react";
import { Thing } from "@/animations/primitives/robot";
import { Bar, Choices, Slider } from "./controls";

export function LocationTag() {
  const [spot, setSpot] = useState(0);
  const tag = spot ? -0.1 : 0.1;
  return (
    <>
      <p className="demo-question">Does the same patch get the same numbers everywhere?</p>
      <Choices labels={["Left patch", "Right patch"]} selected={spot} change={setSpot} />
      <svg viewBox="0 0 300 92" className="demo-diagram" aria-hidden="true">
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${8 + i * 146} 3)`}>
            <rect
              width="138"
              height="84"
              fill="var(--surface)"
              stroke={i === spot ? "var(--accent)" : "var(--border)"}
              strokeWidth="2"
              rx="8"
            />
            {i === spot && (
              <g>
                <rect x="21" y="9" width="48" height="40" fill="#333" />
                <rect x="69" y="9" width="48" height="40" fill="#ccc" />
                <text x="45" y="35" fill="white" textAnchor="middle" fontSize="16">
                  0.2
                </text>
                <text x="93" y="35" fill="#111" textAnchor="middle" fontSize="16">
                  0.8
                </text>
              </g>
            )}
            <text fontSize="15" x="69" y="70" textAnchor="middle" fill="var(--text)">
              Tag ({i ? "−" : ""}0.1, 0)
            </text>
          </g>
        ))}
      </svg>
      <p className="demo-result" aria-live="polite">
        (1, −0.6) + ({tag}, 0) = ({1 + tag}, −0.6)
      </p>
      <p className="demo-note">
        Add the two pixel values to get 1, then subtract the second from the first to get −0.6. Moving this patch changes only
        its position tag.
      </p>
    </>
  );
}

export function Pairs() {
  const [n, setN] = useState(4);
  return (
    <>
      <p className="demo-question">If each tile checks every tile, how many comparisons do you need?</p>
      <svg viewBox="0 0 300 158" className="demo-diagram" aria-hidden="true">
        {Array.from({ length: n * n }, (_, i) => (
          <rect
            key={i}
            x={76 + (i % n) * 12.5}
            y={4 + Math.floor(i / n) * 12.5}
            width="10.5"
            height="10.5"
            rx="2"
            fill={i < n ? "var(--action)" : "var(--vision)"}
          />
        ))}
      </svg>
      <Slider label="Number of tiles" value={n} min={1} max={12} change={setN} />
      <p className="demo-result" aria-live="polite">
        {n} rows × {n} columns = {n * n} comparisons
      </p>
      <p className="demo-note">
        The first row shows the first tile comparing itself with every tile, including itself. Double the number of tiles to see
        the grid grow in both directions.
      </p>
    </>
  );
}

export function Sequence() {
  const [n, setN] = useState(1);
  const [prompt, setPrompt] = useState(0);
  const words = prompt ? 5 : 24;
  return (
    <>
      <p className="demo-question">Which takes more room, a caption or a camera view?</p>
      <Choices labels={["24-token caption", "5-token instruction"]} selected={prompt} change={setPrompt} />
      <Slider label="Images" value={n} min={1} max={4} change={setN} />
      <Bar label="Images" value={n * 256} share={n / 4} tone="vision" />
      <Bar label="Words" value={words} share={words / 1024} />
      <p className="demo-result" aria-live="polite">
        3 + {n} × 256 + {words} + 2 = {5 + 256 * n + words} tokens
      </p>
      <p className="demo-note">
        Each image adds 256 tokens. The three start tokens and two end tokens stay the same as the text and image counts change.
      </p>
    </>
  );
}

export function Neighbours() {
  const [power, setPower] = useState(1);
  const r = 2 ** power;
  const count = 256 / (r * r);
  return (
    <>
      <p className="demo-question">Can a shorter row carry the same amount of information?</p>
      <Choices labels={["Single tiles", "2 × 2 groups", "4 × 4 groups"]} selected={power} change={setPower} />
      <svg viewBox="0 0 300 156" className="demo-diagram" aria-hidden="true">
        {Array.from({ length: 256 }, (_, i) => (
          <rect
            key={i}
            x={4 + (i % 16) * 9}
            y={5 + Math.floor(i / 16) * 9}
            width="8"
            height="8"
            fill={i % 16 < r && i < r * 16 ? "var(--action)" : "var(--vision)"}
          />
        ))}
        {Array.from({ length: count }, (_, i) => (
          <rect
            key={i}
            x={154 + (i % (16 / r)) * 9 * r}
            y={5 + Math.floor(i / (16 / r)) * 9 * r}
            width={9 * r - 1}
            height={9 * r - 1}
            fill={i ? "var(--vision)" : "var(--action)"}
          />
        ))}
      </svg>
      <p className="demo-result" aria-live="polite">
        {count} tokens × {256 * r * r} numbers = 65,536 numbers
      </p>
      <p className="demo-note">
        The highlighted square shows how many neighbours become one token. The numbers are packed into longer lists. None are
        averaged away.
      </p>
    </>
  );
}

export function Projection() {
  const [d, setD] = useState(1);
  const u = (2.4 * 0.1) / d;
  return (
    <>
      <p className="demo-question">Why does a distant object appear closer to the centre?</p>
      <svg viewBox="0 0 300 147" className="demo-diagram" aria-hidden="true">
        <rect x="12" y="5" width="276" height="112" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
        <path d="M150 5V117M12 61H288" stroke="var(--border-strong)" strokeDasharray="4 3" />
        <Thing kind="cube" x={150 + 138 * u} y={61 + 14 / d} size={28 / d} tone="vision" />
        {[-1, 0, 1].map((n) => (
          <text key={n} x={150 + 132 * n} y="139" fontSize="15" fill="var(--text-muted)" textAnchor="middle">
            {n}
          </text>
        ))}
      </svg>
      <Slider label="Distance ahead" value={d} min={0.5} max={2} step={0.1} unit=" m" change={setD} />
      <p className="demo-result" aria-live="polite">
        2.4 × 0.10 ÷ {d.toFixed(1)} ≈ {u.toFixed(2)}
      </p>
      <p className="demo-note">
        The cube stays ten centimetres to the right of the camera’s centre line. Double the distance ahead to halve its offset
        in the picture.
      </p>
    </>
  );
}
