import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import {
  FIGURES,
  FIGURE_IDS,
  STAMP_MEANING,
  isFigureId,
  showsSentence,
  type FigureId,
  type Stamp,
} from "@/figures/catalog";
import { FigureMount } from "@/figures/FigureMount";
import { KitSpecimen, StampMark } from "@/figures/kit";
import { SectionJump } from "@/figures/kit/SectionJump";
import { listFigureUses, type FigureUse } from "@/lib/content";
import { courseTitle } from "@/lib/course";

export const metadata: Metadata = {
  title: "Interactive figures",
  description: "Explore how a robot learns, from splitting an instruction into words to watching the gripper close.",
  alternates: { canonical: "/figures" },
  robots: { index: false },
};

const STAMPS: Stamp[] = ["measured", "computed", "schematic"];

// Ask the question in everyday language. The figure inside names the technical concept.
const questions: Record<FigureId, string> = {
  pipeline: "How does a demonstration become a robot skill?",
  tokenizer: "How does the robot read a sentence?",
  "padding-shift": "What changes when a sentence needs extra space?",
  attention: "Which words can see each other?",
  rotary: "How does the model know the order of the words?",
  "training-step": "How does one mistake change the model?",
  "loss-vs-success": "Does a lower training error mean better grasps?",
  patchify: "What does the camera send to the model?",
  "pooled-vs-tokens": "What gets lost when we summarise a picture?",
  "sequence-layout": "How do words, pictures and movements fit together?",
  "flow-matching": "How does a random guess become a movement?",
  "action-chunks": "How far ahead does the robot plan?",
  copycat: "Can it guess the next move from the last one?",
  "grasp-map": "Where did the gripper actually close?",
  tolerance: "How much can a grasp miss by and still work?",
  "arm-replay": "What happened during a single attempt?",
  timeline: "Where did these ideas come from?",
  onset: "When does the model start using the camera?",
  disturbance: "What if the target moves mid-reach?",
};

function FigureSection({ id, uses }: { id: FigureId; uses: FigureUse[] }) {
  const caption = uses.find((use) => use.caption)?.caption ?? showsSentence(id);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="gallery-figure">
      <h2 id={`${id}-title`}>{questions[id]}</h2>
      <FigureMount id={id} caption={caption} />
      {uses.length > 0 ? (
        <Reveal label="Show related chapters" detail={uses.length} className="gallery-chapters">
          <ul>
            {uses.map((use) => (
              <li key={use.href}>
                <span>Fig. {use.number}</span>
                <div>
                  <Link href={use.href} className="text-link">
                    {courseTitle(use.chapter)}
                  </Link>
                  {use.caption ? <p>{use.caption}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}
    </section>
  );
}

export default function FiguresPage() {
  const uses = listFigureUses();
  const byId = new Map<FigureId, FigureUse[]>(FIGURE_IDS.map((id) => [id, []]));
  const unknown: FigureUse[] = [];
  for (const use of uses) {
    if (isFigureId(use.id)) byId.get(use.id)?.push(use);
    else unknown.push(use);
  }

  return (
    <main id="main" tabIndex={-1} className="page-frame pb-16 outline-none">
      <div className="gallery-layout">
        <SectionJump label="All figures" items={FIGURE_IDS.map((id) => ({ id, title: FIGURES[id].title }))} />
        <div className="min-w-0">
          <header className="page-header">
            <h1 className="page-title">Interactive figures</h1>
            <p className="page-lead">
              Follow one example through training, or try any of the {FIGURE_IDS.length} figures.
              You can <a className="text-link" href="#patchify">inspect a camera image</a> or{" "}
              <a className="text-link" href="#arm-replay">replay a grasp in 3D</a>.
            </p>
            <Reveal label="What the figure labels mean" openLabel="Hide label guide" className="gallery-key">
              <dl>
                {STAMPS.map((stamp) => (
                  <div key={stamp}>
                    <dt><StampMark stamp={stamp} /></dt>
                    <dd>{STAMP_MEANING[stamp]}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </header>

          {FIGURE_IDS.map((id) => (
            <FigureSection key={id} id={id} uses={byId.get(id) ?? []} />
          ))}

          <Reveal label="Show figure developer tools" className="gallery-developer">
            <section id="kit" aria-labelledby="kit-title">
              <h2 id="kit-title">Kit specimen</h2>
              <p className="mb-4 text-ink-muted">
                Use <code>src/figures/kit/Specimen.tsx</code> as a starting point for a new figure.
                This example includes all the controls and chart elements.
              </p>
              <KitSpecimen caption="Play, step, drag the slider, switch the line and the gridlines. Everything works from the keyboard, and with reduced motion the Play button is gone while the rest still responds at once." />
            </section>
            {unknown.length > 0 ? (
              <section aria-labelledby="unknown-title">
                <h2 id="unknown-title">Missing figures</h2>
                <ul>
                  {unknown.map((use) => (
                    <li key={use.href}>
                      <code>{use.id}</code>{" "}
                      <Link href={use.href} className="text-link">
                        Fig. {use.number}, {courseTitle(use.chapter)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </Reveal>
        </div>
      </div>
    </main>
  );
}
