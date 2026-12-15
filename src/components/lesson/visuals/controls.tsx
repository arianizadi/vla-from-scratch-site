import { useId, type ReactNode } from "react";

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  change: (value: number) => void;
}

export function Slider({ label, value, min, max, step = 1, unit = "", change }: SliderProps) {
  const id = useId();
  return (
    <div className="demo-range">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>
        {value}
        {unit}
      </output>
      <input
        type="range"
        id={id}
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={value + unit}
        onChange={(event) => change(event.currentTarget.valueAsNumber)}
      />
    </div>
  );
}

export function Choices({ labels, selected, change }: { labels: string[]; selected: number; change: (index: number) => void }) {
  return (
    <div className="demo-options">
      {labels.map((label, i) => (
        <button type="button" key={label} aria-pressed={selected === i} onClick={() => change(i)}>
          {label}
        </button>
      ))}
    </div>
  );
}

/** Every row shares a scale and a printed value, including at narrow widths. */
export function Bar({
  label,
  share,
  value,
  tone = "accent",
}: {
  label: string;
  share: number;
  value: ReactNode;
  tone?: "action" | "vision" | "accent";
}) {
  return (
    <div className="demo-bar">
      <span>{label}</span>
      <div aria-hidden="true">
        <div style={{ width: `${100 * share}%`, background: `var(--${tone})` }} />
      </div>
      <strong>{value}</strong>
    </div>
  );
}
