import Link from "next/link";
import { ChapterSidebar, type SidebarPart } from "@/components/chapter/ChapterSidebar";
import { ReadingProgress } from "@/components/chapter/ReadingProgress";
import { Glyph } from "@/components/ui/Glyph";
import type { FigureId } from "@/figures/catalog";
import { FigureMount } from "@/figures/FigureMount";
import type { ChapterMeta } from "@/lib/content";
import type { CourseLesson, NeighbourRef } from "@/lib/course";
import type { Lesson, MathEntry } from "@/lessons/define";
import { AnimationSlot } from "@/lessons/AnimationSlot";
import { lessonMinutes } from "@/lessons/validate";
import { Inline } from "./Inline";
import { ModuleCheck, checks } from "./ModuleCheck";
import { MATH_TITLE, MathSection } from "./MathSection";

/** Tell readers what to investigate before they open a figure. */
const exercise: Record<FigureId, [prompt: string, caption: string]> = {
  pipeline: [
    "Follow one example from teacher to robot",
    "The teacher supplies examples. The robot practises on them, then acts in a simulation where we can count its successes.",
  ],
  tokenizer: [
    "Change a word. Which numbers change?",
    "The model reads an instruction as pieces of text called tokens. Each token has its own number.",
  ],
  "padding-shift": [
    "Find a token before and after padding",
    "Adding empty places to a batch can change the position of the next token.",
  ],
  attention: [
    "Turn the mask off. Which words can see each other?",
    "Each row shows how much one token uses each of the others. A causal mask blocks later tokens.",
  ],
  rotary: [
    "Compare two words at different positions",
    "Rotating the two vectors encodes how far apart the tokens are.",
  ],
  "training-step": [
    "Follow one guess through a training step",
    "The model makes a guess, measures its error and uses that error to adjust its weights.",
  ],
  "loss-vs-success": [
    "Does a smaller error mean more successful lifts?",
    "These curves compare training error with the robot’s actual success at the same points in training.",
  ],
  patchify: [
    "How many tiles contain part of the object?",
    "Each square of the camera image becomes a separate input. A small object may occupy only a few squares.",
  ],
  "pooled-vs-tokens": [
    "Move the cube one tile. Which numbers change?",
    "A whole tile’s shift changes which tiles contain the cube, but their average stays the same.",
  ],
  "sequence-layout": [
    "Find the camera image in the input sequence",
    "The reader combines words and image tiles. The part choosing a movement gets a second sequence that includes the robot’s state.",
  ],
  "flow-matching": [
    "Change the step count and follow a noisy guess",
    "Each step moves a random starting point closer to a possible action.",
  ],
  "action-chunks": [
    "How many moves does the robot use before looking again?",
    "The robot plans a group of actions, performs only the first part and then makes a fresh plan.",
  ],
  copycat: [
    "Can you guess the next move from the last one?",
    "The plot measures how closely a previous action predicts the next one.",
  ],
  "grasp-map": [
    "Where does each robot close its fingers?",
    "The overhead view compares the gripper’s closing position with the position of the object.",
  ],
  tolerance: [
    "How far can the gripper miss and still succeed?",
    "Each curve shows how often the grasp succeeds at different distances from the target.",
  ],
  "arm-replay": [
    "Replay the reach and spot the moment the fingers close",
    "The recorded path shows where the gripper moved in relation to the objects on the table.",
  ],
  timeline: [
    "Trace the ideas behind the robot",
    "The timeline connects work on reading, seeing and moving to the development of robot models.",
  ],
  onset: [
    "When does the robot start looking at the target?",
    "These runs compare how often the gripper reaches the named object and how often it succeeds as training progresses.",
  ],
  disturbance: [
    "Watch the target move. Where does the hand land?",
    "The replay compares the object’s old and new positions with the spot where the gripper closed.",
  ],
};

interface LessonViewProps {
  chapter: ChapterMeta;
  lesson: Lesson;
  /** Optional worked examples from src/lessons/<slug>/math.ts. */
  math?: MathEntry[];
  /** Where the lesson sits in the course; undefined outside the main path. */
  place?: CourseLesson;
  /** Total lessons in the course. */
  total: number;
  /** The title the course gives the chapter. */
  title: string;
  parts: SidebarPart[];
  previous?: NeighbourRef;
  next?: NeighbourRef;
  /** The related chapters, resolved. */
  related: { slug: string; title: string }[];
}

/** A warning sign: where the idea breaks. */
function EdgeGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false" className="lesson-list-glyph">
      <path d="M10 2.8 18 16.6H2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M10 8v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10" cy="14.4" r="1.1" fill="currentColor" />
    </svg>
  );
}

/** A tick in a circle: advice that works. */
function TipGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false" className="lesson-list-glyph">
      <circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m6.6 10.2 2.3 2.3 4.6-4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false" className="up-next-arrow">
      <path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The end of a lesson: how far along the course the reader is, and the next
 * lesson as one big, inviting card; the previous one as a quiet link. After
 * the last lesson, the way beyond the course.
 */
export function UpNext({ place, total, previous, next }: { place?: CourseLesson; total: number; previous?: NeighbourRef; next?: NeighbourRef }) {
  return (
    <nav aria-labelledby="up-next-title" className="up-next">
      {place ? (
        <div className="up-next-progress">
          <p className="up-next-progress-text">Lesson {place.number} of {total}</p>
          <span className="up-next-track" aria-hidden="true">
            <span className="up-next-fill" style={{ width: `${(place.number / total) * 100}%` }} />
          </span>
        </div>
      ) : null}
      <h2 id="up-next-title" className="sr-only">
        {next ? "Next lesson" : "Where to go from here"}
      </h2>
      {next ? (
        <Link href={`/learn/${next.slug}`} prefetch rel="next" className="up-next-card">
          <span className="up-next-title">{next.title}</span>
          {next.blurb ? <span className="up-next-blurb">{next.blurb}</span> : null}
          <span className="up-next-cta">
            {next.number ? `Start lesson ${next.number}` : "Read it next"}
            <ArrowGlyph />
          </span>
        </Link>
      ) : place ? (
        <Link href="/learn#extras" className="up-next-card">
          <span className="up-next-title">Beyond the course</span>
          <span className="up-next-blurb">Stories from the experiments, a glossary, and how to run it all yourself.</span>
          <span className="up-next-cta">
            Explore the resources
            <ArrowGlyph />
          </span>
        </Link>
      ) : null}
      {previous ? (
        <p className="up-next-back">
          <Link href={`/learn/${previous.slug}`} rel="prev" className="text-link">
            {previous.number ? `Back to lesson ${previous.number}: ${previous.title}` : `Back to ${previous.title}`}
          </Link>
        </p>
      ) : null}
    </nav>
  );
}

/** The lesson's place in the course: module and lesson number, or "beyond the course". */
export function LessonLocation({ place, total }: { place?: CourseLesson; total: number }) {
  return (
    <nav className="lesson-location" aria-label="Lesson location">
      {place ? (
        <>
          <Link href={`/learn#${place.module.id}`} className="lesson-part">
            <span className="sr-only">Module {place.module.number} </span>
            {place.module.title}
          </Link>
          <Glyph name="chevron" size={14} />
          <span className="lesson-number">
            Lesson {place.number} of {total}
          </span>
        </>
      ) : (
        <Link href="/learn#extras" className="lesson-part">
          Beyond the course
        </Link>
      )}
    </nav>
  );
}

/**
 * A lesson: the idea, a few beats each with an animation, the optional maths,
 * what could go wrong and tips, the takeaway. The technical details sit
 * below as a quiet link.
 */
export function LessonView({ chapter, lesson, math, place, total, title, parts, previous, next, related }: LessonViewProps) {
  const minutes = lessonMinutes(lesson);
  const hasMath = math !== undefined && math.length > 0;
  const check = checks[lesson.slug];
  const sections = [
    ...lesson.beats.map((beat, index) => ({ id: `beat-${index + 1}`, text: beat.title, section: String(index + 1) })),
    ...(hasMath ? [{ id: "math", text: MATH_TITLE, section: "" }] : []),
    { id: "edge-cases", text: "What could go wrong", section: "" },
    { id: "takeaway", text: "Takeaway", section: "" },
    ...(lesson.tryIt?.length ? [{ id: "try-it", text: "Try it yourself", section: "" }] : []),
    ...(check ? [{ id: "module-check", text: "Check your understanding", section: "" }] : []),
  ];
  const fullHref = `/learn/${chapter.slug}/full`;

  return (
    <>
      <ReadingProgress targetId="lesson" />
      <div className="page-frame lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-x-12 xl:grid-cols-[256px_minmax(0,1fr)] xl:gap-x-16">
        <ChapterSidebar parts={parts} currentSlug={chapter.slug} currentTitle={title} sections={sections} rememberLesson={!!place} />

        <main id="main" tabIndex={-1} className="min-w-0 pb-8 outline-none">
          <article id="lesson" className="lesson">
            <header className="lesson-hero">
              <LessonLocation place={place} total={total} />
              <h1 className="lesson-title">{title}</h1>
              <p className="lesson-idea">
                <Inline text={lesson.idea} />
              </p>
              <ul className="lesson-facts" aria-label="About this lesson">
                <li><Glyph name="clock" size={15} /> About {minutes} min</li>
                <li>{lesson.beats.length} {lesson.beats.length === 1 ? "step" : "steps"}</li>
                {lesson.tryIt?.length ? (
                  <li><a href="#try-it" className="lesson-fact-link">Try it yourself</a></li>
                ) : null}
                {hasMath ? (
                  <li>
                    <a href="#math" className="lesson-fact-link">{MATH_TITLE}</a>
                  </li>
                ) : null}
                <li>
                  <Link href={fullHref} className="lesson-fact-link">
                    Technical details
                  </Link>
                </li>
              </ul>
            </header>

            <ol className="lesson-beats">
              {lesson.beats.map((beat, index) => {
                const Animation = beat.animation;
                const id = `beat-${index + 1}`;
                return (
                  <li key={id} id={id} className={`beat ${Animation ? "" : "beat-plain"}`} aria-labelledby={`${id}-title`}>
                    <div className="beat-text">
                      <span className="beat-number" aria-hidden="true">
                        {index + 1}
                      </span>
                      <h2 id={`${id}-title`} className="beat-title">
                        {beat.title}
                      </h2>
                      <p className="beat-body">
                        <Inline text={beat.text} />
                      </p>
                    </div>
                    {Animation ? (
                      <div className="beat-visual">
                        <AnimationSlot animation={Animation} />
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>

            {hasMath ? <MathSection slug={lesson.slug} entries={math} skipHref="#edge-cases" /> : null}

            <section id="edge-cases" aria-label="What could go wrong, and tips" className="lesson-lists">
              <div className="lesson-list lesson-list-edges">
                <h2 className="lesson-list-title">
                  <EdgeGlyph />
                  What could go wrong
                </h2>
                <ul>
                  {lesson.edgeCases.map((item, index) => (
                    <li key={index}>
                      <Inline text={item} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lesson-list lesson-list-tips">
                <h2 className="lesson-list-title">
                  <TipGlyph />
                  Tips
                </h2>
                <ul>
                  {lesson.tips.map((item, index) => (
                    <li key={index}>
                      <Inline text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="takeaway" aria-labelledby="takeaway-title" className="lesson-takeaway">
              <h2 id="takeaway-title" className="lesson-takeaway-label">
                Takeaway
              </h2>
              <p className="lesson-takeaway-text">
                <Inline text={lesson.takeaway} />
              </p>
            </section>

            {lesson.tryIt && lesson.tryIt.length > 0 ? (
              <section id="try-it" aria-labelledby="try-title" className="lesson-try">
                <h2 id="try-title" className="lesson-section-title">
                  Try it yourself
                </h2>
                <div className="lesson-try-figures">
                  {lesson.tryIt.map((id) => (
                    <details key={id} className="lesson-try-item">
                      <summary>
                        <span>{exercise[id][0]}</span>
                        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </summary>
                      <FigureMount id={id} caption={exercise[id][1]} />
                      <Link className="text-link lesson-try-link" href={`/figures#${id}`}>
                        Open this example in the figure gallery
                      </Link>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {check ? <ModuleCheck check={check} /> : null}

            <UpNext place={place} total={total} previous={previous} next={next} />

            <section aria-labelledby="deeper-title" className="lesson-deeper">
              <h2 id="deeper-title" className="lesson-deeper-title">
                Want more?
              </h2>
              <ul className="deeper-links">
                <li>
                  <Link href={fullHref} className="deeper-link">
                    <span className="deeper-link-title">Technical details</span>
                    <span className="deeper-link-text">The code, the exact numbers and how they were measured.</span>
                  </Link>
                </li>
                {(lesson.lab ?? []).map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="deeper-link">
                      <span className="deeper-link-title">In the experiments</span>
                      <span className="deeper-link-text">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {related.length > 0 ? (
                <p className="deeper-related">
                  <span className="deeper-related-label">Related lessons</span>
                  {related.map((item) => (
                    <Link key={item.slug} href={`/learn/${item.slug}`} className="text-link">
                      {item.title}
                    </Link>
                  ))}
                </p>
              ) : null}
            </section>
          </article>
        </main>
      </div>
    </>
  );
}
