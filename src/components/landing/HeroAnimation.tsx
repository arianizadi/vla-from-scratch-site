"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { Glyph } from "@/components/ui/Glyph";
import { currentTheme, subscribeToTheme } from "@/lib/theme";

const targets = [
  { key: "cube", label: "Red cube" },
  { key: "can", label: "Green can" },
  { key: "nut", label: "Blue nut" },
] as const;

type Target = (typeof targets)[number];
type Lift = { id: number; from: Target; phase: "loading" | "playing" };

const reducedMotion = "(prefers-reduced-motion: reduce)";

const subscribe = () => () => {};
const firstTarget = () => targets[0];

function savedTarget() {
  try {
    const key = sessionStorage.getItem("vla:target");
    return targets.find((option) => option.key === key) ?? firstTarget();
  } catch {
    return firstTarget();
  }
}

function ObjectIcon({ name }: { name: Target["key"] }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" strokeLinejoin="round">
      {name === "cube" ? (
        <>
          <path fill="#ff7655" d="M2 6.7 12 2l10 4.7L12 12Z" />
          <path fill="#f54022" d="M2 6.7V17l10 5V12Z" />
          <path fill="#b92413" d="M22 6.7V17l-10 5V12Z" />
        </>
      ) : name === "can" ? (
        <>
          <path fill="#00876b" d="M4 6v12c0 5 16 5 16 0V6Z" />
          <path fill="#0cb88c" d="M4 6v12q1 3 10 3V6Z" />
          <ellipse cx="12" cy="6" rx="8" ry="4" fill="#57dfbd" />
          <ellipse cx="12" cy="6" rx="5" ry="2.3" fill="#098969" />
        </>
      ) : (
        <>
          <path d="M1 10v5l6 6h10l6-6v-5l-6 5H7Z" fill="#143495" />
          <path fill="#4174ff" fillRule="evenodd" d="M1 10l6-6h10l6 6-6 6H7Zm6 0a5 3 0 1 0 10 0 5 3 0 1 0-10 0" />
        </>
      )}
    </svg>
  );
}

export function HeroAnimation() {
  const initial = useSyncExternalStore(subscribe, savedTarget, firstTarget);
  const [selection, setSelection] = useState<Target>();
  const [lift, setLift] = useState<Lift>();
  const image = useRef<HTMLImageElement>(null);
  const target = selection ?? initial;
  const item = target.label.toLowerCase();
  const loading = lift?.phase === "loading";
  const from = lift?.from ?? target;
  const still = loading ? from : target;
  const pose = `/workbench/${still.key}`;

  const playLift = useCallback((video: HTMLVideoElement) => {
    const theme = currentTheme();
    const motion = window.matchMedia(reducedMotion);
    let active = true;
    function finish() {
      if (active) setLift(undefined);
    }
    const unsubscribe = subscribeToTheme(() => {
      if (currentTheme() !== theme) finish();
    });
    motion.addEventListener("change", finish);
    video.onended = () => {
      if (image.current) void image.current.decode().then(finish, finish);
      else finish();
    };
    video.src = `/workbench/${from.key}-${target.key}-${theme}.mp4`;
    void video.play().catch(finish);
    return () => {
      active = false;
      unsubscribe();
      motion.removeEventListener("change", finish);
      video.onended = null;
      video.removeAttribute("src");
      video.load();
    };
  }, [from.key, target.key]);

  function pick(next: Target) {
    setSelection(next);
    try {
      sessionStorage.setItem("vla:target", next.key);
    } catch {
      // The choice still works here when storage is blocked.
    }
    if (window.matchMedia(reducedMotion).matches) {
      setLift(undefined);
      return;
    }
    setLift({ id: (lift?.id ?? 0) + 1, from: still, phase: "loading" });
  }

  return (
    <figure className="workbench" aria-label="Try a robot instruction">
      <div className="workbench-scene" aria-busy={loading}>
        <picture>
          <source
            type="image/webp"
            srcSet={`${pose}-sm.webp 1200w, ${pose}.webp 2400w`}
            sizes="(max-width: 480px) calc(100vw - 8px), (max-width: 799px) min(100vw - 32px, 510px), (min-width: 1360px) 715px, 52vw"
          />
          <img
            ref={image}
            className="workbench-arm"
            src={`${pose}.webp`}
            alt={`The robot arm lifts the ${still.label.toLowerCase()} and leaves the other two objects on the table.`}
            width={2400}
            height={1776}
            fetchPriority="high"
          />
        </picture>
        {lift && (
          <video
            key={lift.id}
            ref={playLift}
            className="workbench-lift"
            aria-hidden="true"
            muted
            playsInline
            preload="none"
            onPlaying={() => setLift({ ...lift, phase: "playing" })}
            onError={() => setLift(undefined)}
            onPause={(event) => {
              if (!event.currentTarget.ended) setLift(undefined);
            }}
          />
        )}
        <div className="instruction" aria-live="polite" aria-atomic="true">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 10v4m5-9v14m5-17v20m5-15v10m5-7v4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <span>{loading ? "Loading" : "Pick up"} the <strong>{item}</strong></span>
        </div>
      </div>
      <figcaption className="target-chooser">
        <span className="target-intro">Try another object</span>
        <div className="target-options" role="group" aria-label="Choose an object to pick up">
          {targets.map((choice) => (
            <button
              key={choice.key}
              className="target"
              type="button"
              aria-pressed={choice === target}
              onClick={() => pick(choice)}
            >
              <ObjectIcon name={choice.key} /> {choice.label}
            </button>
          ))}
          <button
            type="button"
            aria-label={`Replay lifting the ${item}`}
            title="Replay lift"
            onClick={() => pick(target)}
            className="target-replay"
          >
            <Glyph name="replay" size={20} />
          </button>
        </div>
      </figcaption>
      <noscript>Changing the instruction changes which object the arm picks up.</noscript>
    </figure>
  );
}
