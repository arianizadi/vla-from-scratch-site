import type { Metadata } from "next";
import Link from "next/link";
import { RECIPE_STEPS, RecipeResult, StepCommand } from "@/components/site/RunRecipe";
import { getCourse } from "@/lib/course";
import { repoUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Run it yourself",
  description: "Record examples, train a robot in a simulator and test it on new scenes.",
  alternates: { canonical: "/run-it-yourself" },
};

export default function RunItYourselfPage() {
  const course = getCourse();
  const run = course.extras.find((extra) => extra.id === "run");
  const first = course.lessons[0];

  return (
    <main id="main" tabIndex={-1} className="page-frame pb-16 outline-none">
      <header className="page-header">
        <h1 className="page-title">Run it yourself</h1>
        <p className="page-lead">
          Train a simulated arm to pick up the object you name. Then move the object while the arm is reaching
          and see if it changes course.
        </p>
        <p className="page-related">
          <Link className="text-link" href="/figures#arm-replay">Preview a grasp in 3D</Link>
          {first ? <Link href={`/learn/${first.slug}`} className="text-link">Take lesson 1 without code</Link> : null}
        </p>
      </header>

      <div className="run-layout">
        <aside className="run-prerequisites" aria-labelledby="requirements">
          <h2 id="requirements">Before you start</h2>
          <ul>
            <li>A Linux computer with an NVIDIA graphics card</li>
            <li>The <code>uv</code> package manager</li>
            <li>Several hours for training</li>
          </ul>
          <a href={site.tutorialRepo} className="button button-primary">Get the code on GitHub</a>
          <p>
            Open a terminal in the project folder. Run each command there, in order.{" "}
            <a className="text-link" href="#guides-title">See the setup guides</a>
          </p>
        </aside>

        <section aria-labelledby="steps-title" className="min-w-0">
          <h2 id="steps-title" className="run-section-title">From examples to a working grasp</h2>
          <ol className="run-steps">
            {RECIPE_STEPS.map((step, index) => (
              <li key={step.title} className="run-step">
                <span className="run-step-number" aria-hidden="true">{index + 1}</span>
                <div className="min-w-0">
                  <h3 className="run-step-title">{step.title}</h3>
                  <p className="run-step-text">{step.text}</p>
                  <StepCommand command={step.command} />
                </div>
              </li>
            ))}
          </ol>
          <RecipeResult />
        </section>
      </div>

      <section aria-labelledby="guides-title" className="max-w-[960px]">
        <h2 id="guides-title" className="run-section-title">Setup and troubleshooting</h2>
        <p className="run-section-lead">Find the full instructions for a step or look up a simulator option.</p>
        <ul className="run-guides">
          {(run?.chapters ?? []).map((chapter) => (
            <li key={chapter.slug}>
              <Link href={`/learn/${chapter.slug}`}>
                <strong>{chapter.title}</strong>
                <span>{chapter.blurb}</span>
              </Link>
            </li>
          ))}
          <li>
            <a href={repoUrl("README.md")}>
              <strong>Project README</strong>
              <span>The original commands and their other options.</span>
            </a>
          </li>
          <li>
            <a href={repoUrl("sim/pickup/README.md")}>
              <strong>Simulator README</strong>
              <span>How the tasks, scenes and scripts work.</span>
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
