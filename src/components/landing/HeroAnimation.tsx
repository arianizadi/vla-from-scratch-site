"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Glyph } from "@/components/ui/Glyph";

const targets = [
  { key: "cube", label: "Red cube" },
  { key: "can", label: "Green can" },
  { key: "nut", label: "Blue nut" },
] as const;

type Target = (typeof targets)[number];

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

/**
 * Each lift is one finite render of the same two-link arm. A still works without
 * JavaScript. The much larger motion file is only requested on interaction.
 */
export function HeroAnimation() {
  const initial = useSyncExternalStore(subscribe, savedTarget, firstTarget);
  const [selection, setSelection] = useState<Target>();
  const target = selection ?? initial;
  const [motion, setMotion] = useState<string>();
  const [loading, setLoading] = useState(false);
  const clips = useRef(new Map<string, Blob>());
  const request = useRef<AbortController | null>(null);
  const item = target.label.toLowerCase();

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => () => {
    if (motion) URL.revokeObjectURL(motion);
  }, [motion]);

  async function pick(next: Target) {
    request.current?.abort();
    setSelection(next);
    try {
      sessionStorage.setItem("vla:target", next.key);
    } catch {
      // The choice still works here when storage is blocked.
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoading(false);
      setMotion(undefined);
      return;
    }

    // Browsers share the playback position of identical animated images.
    // Replay with a fresh URL, reusing the bytes of each requested clip.
    const controller = new AbortController();
    request.current = controller;
    try {
      let clip = clips.current.get(next.key);
      if (!clip) {
        setLoading(true);
        const response = await fetch(`/workbench/${next.key}-lift.webp`, { signal: controller.signal });
        if (!response.ok) throw new Error("Lift unavailable");
        clip = await response.blob();
        clips.current.set(next.key, clip);
      }
      if (!controller.signal.aborted) setMotion(URL.createObjectURL(clip));
    } catch {
      if (!controller.signal.aborted) setMotion(undefined);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  return (
    <figure className="workbench" aria-label="Try a robot instruction">
      <div className="workbench-scene" aria-busy={loading}>
        <Image
          className="workbench-arm"
          src={motion ?? `/workbench/${target.key}.webp`}
          alt={`The robot arm lifts the ${item} and leaves the other two objects on the table.`}
          width={1500}
          height={1110}
          preload={!motion}
          fetchPriority="high"
          sizes="(max-width: 520px) 100vw, (max-width: 799px) 510px, (min-width: 1360px) 716px, 52vw"
          unoptimized={!!motion}
          onError={() => setMotion(undefined)}
        />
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
