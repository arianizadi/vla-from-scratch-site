import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/landing/Hero";
import { ModuleArt } from "@/components/landing/ModuleArt";
import { Glyph } from "@/components/ui/Glyph";
import { getCourse } from "@/lib/course";
import { lessonIdeas, lessonTitles } from "@/lessons";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [titles, ideas] = await Promise.all([lessonTitles(), lessonIdeas()]);
  const course = getCourse(titles);
  const first = course.lessons[0];

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero firstHref={first ? `/learn/${first.slug}` : undefined} />
      <div className="page-frame">
        {course.modules.length > 0 ? (
          <section aria-labelledby="modules-title" className="landing-section">
            <div className="course-intro">
              <h2 id="modules-title">The learning path</h2>
              <Link href="/learn">
                {course.modules.length} modules, {course.lessons.length} lessons <Glyph name="arrow-right" size={17} />
              </Link>
            </div>
            <ol className="modules">
              {course.modules.map((module) => {
                const minutes = module.lessons.reduce((sum, lesson) => sum + (ideas.get(lesson.slug)?.minutes ?? 0), 0);
                return (
                  <li key={module.id}>
                    <Link href={`/learn#${module.id}`} className="module-link" data-topic={module.id}>
                      <div className="module-cover">
                        <span className="module-index"><span className="sr-only">Module </span>{module.number}</span>
                        <ModuleArt id={module.id} />
                      </div>
                      <div className="module-copy">
                        <h3>{module.title}<Glyph name="chevron" size={18} /></h3>
                        <p>{module.about}</p>
                        <span className="module-time">
                          {module.lessons.length} {module.lessons.length === 1 ? "lesson" : "lessons"}
                          {minutes > 0 ? <><Glyph name="clock" size={15} /> {minutes} min</> : null}
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ) : null}
        <section aria-labelledby="experiment-title" className="landing-further">
          <div>
            <h2 id="experiment-title">Does it pick the right object?</h2>
            <p>The arm above is an illustration. Watch trained models try the same task and see where they go wrong.</p>
          </div>
          <div className="further-links">
            <Link className="button button-primary" href="/lab">See experiments <Glyph name="arrow-right" size={16} /></Link>
            <Link className="text-link" href="/run-it-yourself">Run it yourself</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
