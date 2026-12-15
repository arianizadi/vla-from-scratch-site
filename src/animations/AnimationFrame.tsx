"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useInView, usePageVisible, useReducedMotion } from "@/figures/kit/hooks";
import { HOLD, LAST_HOLD, LOOP_FADE } from "./motion";
import { usePlaybackTurn } from "./usePlaybackTurn";

export interface AnimationFrameProps {
  /** Short visible title: what the drawing is about, in a few words. */
  title: string;
  /**
   * The whole animation in one or two plain sentences, for screen readers and
   * for anyone who cannot watch it. Say what happens, not what it looks like.
   */
  description: string;
  /** One short caption per step, shown under the drawing as the step plays. At least one. */
  steps: string[];
  /** Draws the scene for a step (0-based). Pure: same step, same drawing. */
  children: (step: number) => ReactNode;
  /** Optional inputs that change the scene and can jump to a specific step. */
  controls?: (goTo: (step: number) => void) => ReactNode;
  /** Drawing size in SVG units. Default [480, 280]; keep text at 14 units or more. */
  size?: [number, number];
  /** The step shown with reduced motion, before scripts run and in print. Default: the last. */
  still?: number;
  /** How long each step stays, ms: one number for all, or one per step. */
  hold?: number | number[];
  /** Start again after the last step. By default, hold the final diagram. */
  loop?: boolean;
  /**
   * "card" (default): the framed stage used in lessons. "bare": no frame and
   * no visible title, for a page's hero; the controls float in a corner.
   */
  variant?: "card" | "bare";
  className?: string;
}

const subscribeNothing = () => () => {};

/** False during the server render and hydration, true after. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
}

function holdFor(hold: AnimationFrameProps["hold"], step: number, last: number, caption: string): number {
  const authored = Array.isArray(hold) ? hold[step] : hold;
  // Leave time to read the longer captions before the next step arrives.
  return authored ?? Math.max(step === last ? LAST_HOLD : HOLD, 650 + caption.split(/\s+/).length * 245);
}

/**
 * The frame every explanation animation is drawn in: title, the SVG stage,
 * one caption per step, step pips, play/pause and replay.
 *
 * - Plays when at least 45% of it is on screen, pauses when it leaves or the
 *   tab is hidden, and holds on the result until the reader replays it.
 * - The server renders the `still` step, so the page never shifts and works
 *   without scripts. With reduced motion the still step stays; the pips still
 *   switch steps, instantly.
 * - Colours come from CSS variables (tone classes), so both themes work.
 */
export function AnimationFrame({
  title,
  description,
  steps,
  children,
  controls,
  size = [480, 280],
  still,
  hold,
  loop = false,
  variant = "card",
  className = "",
}: AnimationFrameProps) {
  const last = Math.max(0, steps.length - 1);
  const stillStep = Math.min(Math.max(still ?? last, 0), last);

  const ref = useRef<HTMLElement>(null);
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const titleId = useId();
  const descId = useId();
  const stageId = useId();
  const zoomControl = useRef<HTMLButtonElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [request, setRequest] = useState(0);
  const inView = useInView(ref, { amount: request ? 0.01 : 0.45 });

  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [started, setStarted] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [ended, setEnded] = useState(false);
  const [fading, setFading] = useState(false);
  const [instant, setInstant] = useState(false);
  const [manualStep, setManualStep] = useState<number | null>(null);
  const [announced, setAnnounced] = useState("");

  const motion = hydrated && !reduced;
  const eligible = motion && last > 0 && inView && pageVisible && !userPaused && !ended;
  const playing = usePlaybackTurn(titleId, eligible, request);
  const duration = holdFor(hold, step, last, steps[step]);

  // Mark the first time the animation plays: until then it rests on step 0 without transitions.
  useEffect(() => {
    if (!playing || started) return;
    const timer = window.setTimeout(() => setStarted(true), 0);
    return () => window.clearTimeout(timer);
  }, [playing, started]);

  // The clock: hold the step, then move on, or start the fade that loops back to the start.
  useEffect(() => {
    if (!playing || !started || fading) return;
    const timer = window.setTimeout(() => {
      if (step < last) setStep(step + 1);
      else if (!loop) setEnded(true);
      else if (last === 0) setCycle((value) => value + 1);
      else setFading(true);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [playing, started, fading, step, last, loop, duration, cycle]);

  // The loop: once faded out, jump to the first step without transitions. It
  // completes even if the frame scrolls away meanwhile, so it never stays blank.
  useEffect(() => {
    if (!fading) return;
    const timer = window.setTimeout(() => {
      setInstant(true);
      setStep(0);
      setCycle((value) => value + 1);
      setFading(false);
    }, LOOP_FADE);
    return () => window.clearTimeout(timer);
  }, [fading]);

  // A jump (loop, replay) renders once without transitions, then they come back.
  useEffect(() => {
    if (!instant) return;
    const timer = window.setTimeout(() => setInstant(false), 40);
    return () => window.clearTimeout(timer);
  }, [instant]);

  // Which step is drawn: the still one on the server and under reduced motion
  // (unless the reader picked one), otherwise the clock's.
  const shownStep = !motion ? (manualStep ?? stillStep) : step;
  const resting = !motion || !started;

  const goTo = (target: number) => {
    if (motion) {
      setFading(false);
      setStep(target);
      setUserPaused(true);
      setStarted(true);
      setEnded(false);
    } else {
      setManualStep(target);
    }
    setAnnounced(`Step ${target + 1} of ${steps.length}: ${steps[target]}`);
  };

  const replay = ended || (step === last && !playing);
  const playLabel = replay ? "Play from the start" : playing ? "Pause" : "Play";

  const togglePlay = () => {
    if (replay) {
      setInstant(true);
      setStep(0);
      setCycle((value) => value + 1);
      setEnded(false);
    }
    if (!playing) setRequest((value) => value + 1);
    setFading(false);
    setUserPaused(playing);
    setStarted(true);
    setAnnounced(replay ? "Playing from the start" : playing ? "Paused" : "Playing");
  };

  const toggleZoom = () => {
    if (!zoomed) {
      if (motion) {
        setFading(false);
        setUserPaused(true);
      }
      setAnnounced("Diagram enlarged. Scroll sideways to see the rest.");
    } else {
      setAnnounced("Diagram fits the page.");
    }
    setZoomed(!zoomed);
  };

  const [width, height] = size;

  return (
    <figure
      ref={ref}
      className={`anim ${variant === "bare" ? "anim-bare" : ""} ${className}`}
      data-playing={playing ? "true" : "false"}
      data-instant={instant || resting ? "" : undefined}
      data-fading={fading ? "" : undefined}
      data-zoomed={zoomed ? "" : undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape" && zoomed) {
          event.preventDefault();
          toggleZoom();
          zoomControl.current?.focus();
        }
      }}
    >
      <figcaption className="anim-head">
        <span id={titleId} className="anim-title">{title}</span>
        {variant === "card" ? (
          <button
            ref={zoomControl}
            className="anim-zoom"
            aria-controls={stageId}
            aria-label={zoomed ? "Fit diagram to page" : "Zoom in on diagram"}
            onClick={toggleZoom}
            type="button"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <circle cx="8.25" cy="8.25" r="6" />
              <path d="m13 13 4.5 4.5M5.8 8.25h4.9" />
              {!zoomed ? <path d="M8.25 5.8v4.9" /> : null}
            </svg>
            {zoomed ? "Fit" : "Zoom"}
          </button>
        ) : null}
      </figcaption>
      {controls ? <div className="anim-inputs">{controls(goTo)}</div> : null}
      {zoomed ? <p className="anim-pan">Scroll sideways to explore the diagram.</p> : null}

      <div
        id={stageId}
        className="anim-stage"
        role={zoomed ? "region" : undefined}
        aria-label={zoomed ? "Enlarged diagram, scroll sideways" : undefined}
        tabIndex={zoomed ? 0 : undefined}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby={titleId}
          aria-describedby={descId}
          style={{ aspectRatio: `${width} / ${height}` }}
          className="anim-svg"
        >
          {children(shownStep)}
        </svg>
      </div>
      <p id={descId} className="sr-only">{description}</p>

      <div className="anim-foot">
        {last > 0 ? (
          <div className="anim-controls" role="group" aria-label={`Steps for ${title}`}>
            {!reduced ? (
              <button type="button" className="anim-button anim-play" onClick={togglePlay} aria-label={playLabel} title={playLabel}>
                <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">
                  {replay ? (
                    <path d="M3.5 10a6.5 6.5 0 1 0 2.1-4.8M5.6 1.5v4.1h4.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  ) : playing ? (
                    <path d="M6.5 4.5v11M13.5 4.5v11" stroke="currentColor" strokeWidth="3.25" strokeLinecap="round" />
                  ) : (
                    <path d="M6 3.3v13.4L17 10z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  )}
                </svg>
              </button>
            ) : null}
            <button type="button" className="anim-button" onClick={() => goTo(shownStep - 1)} disabled={shownStep === 0} aria-label="Previous step" title="Previous step">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m12.5 4.5-5.5 5.5 5.5 5.5" />
              </svg>
            </button>
            <ol className="anim-pips" aria-label="Steps">
              {steps.map((label, index) => (
                <li key={index}>
                  <button
                    type="button"
                    className="anim-pip"
                    aria-label={`Step ${index + 1}: ${label}`}
                    aria-current={index === shownStep ? "step" : undefined}
                    onClick={() => goTo(index)}
                  >
                    <span
                      key={index === shownStep ? `${cycle}-${shownStep}` : undefined}
                      className="anim-pip-fill"
                      style={index === shownStep ? { animationDuration: `${duration}ms` } : undefined}
                      data-run={index === shownStep && motion && started ? "" : undefined}
                      data-done={index < shownStep ? "" : undefined}
                    />
                  </button>
                </li>
              ))}
            </ol>
            <button type="button" className="anim-button" onClick={() => goTo(shownStep + 1)} disabled={shownStep === last} aria-label="Next step" title="Next step">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
              </svg>
            </button>
          </div>
        ) : null}
        <p className="anim-caption" aria-hidden="true">
          {last > 0 ? <span className="anim-count">{shownStep + 1} / {steps.length}</span> : null}
          {/* Stack all captions in one grid cell to reserve the longest caption's height. */}
          <span className="anim-lines">
            {steps.map((label, index) => (
              <span className="anim-caption-text" key={index} aria-hidden={index !== shownStep}>{label}</span>
            ))}
          </span>
        </p>
      </div>
      <p aria-live="polite" className="sr-only">{announced}</p>
    </figure>
  );
}
