"use client";

/**
 * Renders one lesson animation by its id ("10-tokens/animations/TokensToIds#TokensToIds"),
 * loading only that animation's code. The server renders it in full (the still
 * frame is in the static HTML); in the browser its chunk loads on its own and
 * the drawing hydrates when it arrives, so a page ships the animations it shows
 * and no others. See scripts/lesson-data-loader.cjs for where the ids come from.
 */

import { Component, createElement, use, type ComponentType } from "react";
import { ANIMATIONS } from "./generated/animations";

const loaded = new Map<string, Promise<ComponentType>>();

function loadAnimation(id: string): Promise<ComponentType> {
  const cached = loaded.get(id);
  if (cached) return cached;
  const [file, name] = id.split("#");
  const load = ANIMATIONS[file];
  const promise = (async () => {
    if (!load) throw new Error(`No animation src/lessons/${file}.tsx in the registry; run node scripts/gen-animation-registry.mjs`);
    const exports = await load();
    const found = exports[name];
    if (typeof found !== "function" && typeof found !== "object") throw new Error(`src/lessons/${file}.tsx has no export ${name}`);
    return found as ComponentType;
  })();
  loaded.set(id, promise);
  return promise;
}

function Loaded({ id }: { id: string }) {
  return createElement(use(loadAnimation(id)));
}

/** A missing chunk should leave the surrounding lesson readable. A fresh
 * import can recover a dropped connection. A retired chunk after a deploy
 * needs a reload to fetch the new registry. */
class DiagramBoundary extends Component<{ id: string }> {
  state = { failed: false, retried: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  retry = () => {
    if (this.state.retried) {
      window.location.reload();
      return;
    }
    loaded.delete(this.props.id);
    this.setState({ failed: false, retried: true });
  };

  render() {
    if (!this.state.failed) return <Loaded id={this.props.id} />;
    return (
      <div className="rounded-card border border-line bg-surface p-6">
        <p role="alert" className="mb-4">This diagram couldn’t load. You can keep reading or try again.</p>
        <button type="button" className="button button-small" onClick={this.retry}>
          {this.state.retried ? "Reload lesson" : "Retry diagram"}
        </button>
      </div>
    );
  }
}

export function LessonAnimation({ id }: { id: string }) {
  // Keep the still in the initial HTML. A nested streaming boundary would
  // hide it behind a script-dependent placeholder on the prerendered page.
  return <DiagramBoundary key={id} id={id} />;
}
