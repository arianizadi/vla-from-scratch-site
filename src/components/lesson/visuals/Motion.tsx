"use client";

import { useState } from "react";
import { Choices, Slider } from "./controls";

/** The worked examples use at most three decimal places. Keep trailing zeroes off the rulers. */
function numberText(n: number, decimals = 3) {
  return String(Number(n.toFixed(decimals))).replace("-", "−");
}

export function Blend() {
  const [percent, setPercent] = useState(25);
  const level = percent / 100;
  const mixture = (1 - level) * 2 + level * -1;
  // Put the numbers in ascending order, so increasing the share of −1 moves left.
  const x = 288 - 256 * level;
  return (
    <>
      <p className="demo-question">How does noise change an action?</p>
      <svg className="demo-diagram" viewBox="0 0 320 104" aria-hidden="true" textAnchor="middle" fontSize="16">
        <path d="M32 54H288" stroke="var(--border-strong)" strokeWidth="3" />
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} d={`M${32 + 12.8 * i} 54v${i % 5 ? 6 : 11}`} stroke="var(--border-strong)" />
        ))}
        <path d={`M288 54H${x}`} stroke="var(--accent)" strokeWidth="4" />
        <rect x="26" y="48" width="12" height="12" rx="2" fill="var(--text-muted)" />
        <circle cx="288" cy="54" r="7" fill="var(--action)" />
        <text x="16" y="90" textAnchor="start" fill="var(--text-muted)">
          Noise −1
        </text>
        <text x="304" y="90" textAnchor="end" fill="var(--action)">
          Action 2
        </text>
        <g transform={`translate(${x} 0)`}>
          <path d="M-6 34H6L0 43Z" fill="var(--accent)" />
          <circle cy="54" r="10" fill="none" stroke="var(--accent)" strokeWidth="2" />
          <text y="23" fontSize="18" fontWeight="700" fill="var(--accent)">
            {numberText(mixture)}
          </text>
        </g>
      </svg>
      <Slider label="Noise level" value={percent} min={0} max={100} step={5} unit="%" change={setPercent} />
      <p className="demo-result" aria-live="polite">
        {numberText(1 - level)} × 2 + {level} × (−1) = {numberText(mixture)}
      </p>
      <p className="demo-note">
        The mixture moves along the ruler. The target stays at −3 because the arrow runs three units left, from 2 to −1.
      </p>
    </>
  );
}

const FLOW_STEPS = [1, 2, 4, 10];

export function FlowStep() {
  const [choice, setChoice] = useState(2);
  const steps = FLOW_STEPS[choice];
  const fraction = 1 / steps;
  const next = 1 - fraction * -2;
  const x = 160 + 128 * fraction;
  return (
    <>
      <p className="demo-question">How far does the first flow step go?</p>
      <Choices labels={FLOW_STEPS.map((n) => (n === 1 ? "1 step" : `${n} steps`))} selected={choice} change={setChoice} />
      <svg className="demo-diagram" viewBox="0 0 320 128" aria-hidden="true" fontSize="16" textAnchor="middle">
        <g fill="var(--text-muted)">
          <text x="90" y="21">
            Prediction −2
          </text>
          <path d="M32 39l10-7v14Z" />
          <path d="M42 39H160" stroke="var(--text-muted)" strokeWidth="3" strokeLinecap="round" />
        </g>
        <path d="M160 39V86" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="160" cy="39" r="4" fill="var(--text-muted)" />
        <text x="174" y="44" textAnchor="start" fill="var(--text)">
          Start at 1
        </text>
        <path d="M32 86H288" stroke="var(--border-strong)" strokeWidth="2" />
        {[-1, 0, 1, 2, 3].map((tick) => (
          <g key={tick} transform={`translate(${160 + (tick - 1) * 64} 86)`}>
            <path d="M0 0v8" stroke="var(--border-strong)" strokeWidth="2" />
            <text y="30" fill="var(--text-muted)">
              {numberText(tick)}
            </text>
          </g>
        ))}
        <path d={`M160 86H${x - 5}`} stroke="var(--accent)" strokeWidth="4" />
        <circle cx="160" cy="86" r="4" fill="var(--accent)" />
        <path d={`M${x} 86l-8 -6v12Z`} fill="var(--accent)" />
        <text x={x} y="73" fill="var(--accent)" fontSize="18" fontWeight="700">
          {numberText(next)}
        </text>
      </svg>
      <p className="demo-result" aria-live="polite">
        1 − {fraction} × (−2) = {numberText(next)}
      </p>
      <p className="demo-note">
        Subtracting a negative number moves the guess right by {numberText(next - 1)}.
        {steps === 1
          ? " That uses the entire prediction in one step."
          : " The policy predicts a fresh arrow before the next step."}
      </p>
    </>
  );
}

export function ChunkRate() {
  const [used, setUsed] = useState(8);
  const rate = 20 / used;
  const rounded = Number(rate.toFixed(2));
  const seconds = used / 20;
  return (
    <>
      <p className="demo-question">When does the robot look again?</p>
      <svg className="demo-diagram" viewBox="0 0 320 110" aria-hidden="true" fontSize="16">
        <g transform={`translate(${17.5 + used * 19} 20)`}>
          <path d="M0 12V72" stroke="var(--vision)" strokeWidth="2" />
          <path
            d="M-12 -6H-7L-4 -10H4L7 -6H12V10H-12Z"
            fill="var(--vision)"
            stroke="var(--vision)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cy="2" r="5" fill="var(--surface)" />
          <circle cy="2" r="2.5" fill="var(--vision)" />
        </g>
        {Array.from({ length: 15 }, (_, i) => (
          <rect
            key={i}
            x={20 + i * 19}
            y="42"
            width="14"
            height="28"
            rx="3"
            fill={i < used ? "var(--action)" : "var(--surface)"}
            stroke={i < used ? "var(--action)" : "var(--border-strong)"}
            strokeDasharray={i < used ? undefined : "3 2"}
            strokeWidth="1.5"
          />
        ))}
        <text x="20" y="104" fill="var(--action)">
          {used} used
        </text>
        <text x="300" y="104" textAnchor="end" fill="var(--text-muted)">
          {15 - used} skipped
        </text>
      </svg>
      <Slider label="Commands per look" value={used} min={1} max={15} change={setUsed} />
      <p className="demo-result" aria-live="polite">
        20 ÷ {used} {rounded === rate ? "=" : "≈"} {rounded} looks per second
      </p>
      <p className="demo-note">
        At 20 commands per second, the camera guides a new plan every {seconds} seconds.
        {used === 15 ? " The arm follows the whole plan." : " The next plan replaces the skipped commands."}
      </p>
    </>
  );
}

export function JointAngle() {
  const [angle, setAngle] = useState(0.01);
  const distance = 0.5 * angle;
  const mm = Math.round(1000 * distance);
  const degrees = (angle * 180) / Math.PI;
  const tickY = (mark: number) => 110 - mark * 4;
  return (
    <>
      <p className="demo-question">How far does a small turn move the gripper?</p>
      <svg className="demo-diagram" viewBox="0 0 320 154" aria-hidden="true" fontSize="16" textAnchor="middle">
        {/* The arm turns through the actual angle. The ruler magnifies the tip displacement. */}
        <path d="M184 75L238 24M184 75L238 116" stroke="var(--border-strong)" strokeDasharray="4 4" fill="none" />
        <path d="M26 45v-9H184v9" stroke="var(--text-muted)" strokeWidth="1.5" fill="none" />
        <text x="105" y="25" fill="var(--text-muted)">
          0.5 m
        </text>
        <path d="M26 75H198" stroke="var(--action)" strokeWidth="2" strokeDasharray="4 3" />
        <g transform={`translate(26 75) rotate(${-degrees})`}>
          <path
            d="M112 0H130M158 -10H130V10H158"
            stroke="var(--text-muted)"
            strokeWidth="6"
            strokeLinejoin="round"
            fill="none"
          />
          <rect x="0" y="-12" width="120" height="24" rx="9" fill="#f9fcff" stroke="#7287a5" strokeWidth="2" />
          <rect x="24" y="-4" width="74" height="8" rx="4" fill="#364b6a" />
          <circle r="18" stroke="#7287a5" strokeWidth="2" fill="#f9fcff" />
          <circle r="14" fill="#354968" />
          <circle r="10" fill="#346afd" />
          <circle r="5" fill="#172b49" />
          <circle cx="158" r="5" fill="var(--action)" />
        </g>
        <text x="100" y="122" fill="var(--text)">
          {numberText(degrees, 2)}° turn
        </text>
        <rect x="232" y="10" width="84" height="118" rx="12" fill="var(--surface)" stroke="var(--border-strong)" />
        {[0, 5, 10, 15, 20].map((mark) => (
          <g key={mark} transform={`translate(266 ${tickY(mark)})`}>
            <path d="M0 0h12" stroke="var(--border-strong)" strokeWidth="2" />
            <text x="29" y="5" fill="var(--text-muted)">
              {mark}
            </text>
          </g>
        ))}
        <path d="M254 30V110" stroke="var(--grid)" strokeWidth="6" />
        <path d={`M254 110V${tickY(mm)}`} stroke="var(--action)" strokeWidth="6" />
        <circle cx="254" cy={tickY(mm)} r="6" fill="var(--action)" />
        <text x="274" y="146" fill="var(--text-muted)">
          Tip (mm)
        </text>
      </svg>
      <Slider label="Joint turn" value={angle} min={0} max={0.04} step={0.002} unit=" rad" change={setAngle} />
      <p className="demo-result" aria-live="polite">
        0.5 × {angle} = {numberText(distance)} m = {mm} mm
      </p>
      <p className="demo-note">The ruler magnifies the tip’s travel. Double the angle and the tip travels twice as far.</p>
    </>
  );
}
