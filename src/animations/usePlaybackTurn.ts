"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

// Visible diagrams take turns. Pressing Play moves one to the front,
// even if another diagram on the same screen is midway through a step.
const waiting = new Set<string>();
const subscribers = new Set<() => void>();
let current: string | undefined;

function subscribe(listener: () => void) {
  subscribers.add(listener);
  return () => subscribers.delete(listener);
}

function select(id: string | undefined) {
  if (current === id) return;
  current = id;
  subscribers.forEach((listener) => listener());
}

export function usePlaybackTurn(id: string, eligible: boolean, request: number) {
  const lastRequest = useRef(0);
  const active = useSyncExternalStore(subscribe, () => current === id, () => false);

  useEffect(() => {
    if (!eligible) return;
    waiting.add(id);
    if (current === undefined || request !== lastRequest.current) select(id);
    lastRequest.current = request;
    return () => {
      waiting.delete(id);
      if (current === id) select(waiting.values().next().value);
    };
  }, [eligible, id, request]);

  return eligible && active;
}
