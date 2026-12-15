import type { Metadata } from "next";
import Link from "next/link";
import { ContinueLesson } from "@/components/curriculum/ContinueLesson";
import { CourseExtras, CourseOutline } from "@/components/curriculum/CourseOutline";
import { Glyph } from "@/components/ui/Glyph";
import { SectionJump } from "@/figures/kit/SectionJump";
import { getCourse } from "@/lib/course";
import { lessonIdeas, lessonTitles } from "@/lessons";

export const metadata: Metadata = {
  title: "The course",
  description:
    "Short lessons in order, from the big picture to testing a robot: how a model reads words, sees pictures, chooses movements and learns from examples.",
  alternates: { canonical: "/learn" },
};

export default async function LearnPage() {
  const [titles, ideas] = await Promise.all([lessonTitles(), lessonIdeas()]);
  const course = getCourse(titles);
  const first = course.lessons[0];
  const ready = new Map([...ideas].map(([slug, summary]) => [slug, { minutes: summary.minutes }]));
  const links = [
    ...course.modules.map(({ id, title, number }) => ({ id, title, number })),
    ...(course.extras.some((extra) => extra.chapters.length) ? [{ id: "extras", title: "Beyond the course" }] : []),
  ];

  return (
    <main id="main" tabIndex={-1} className="page-frame pb-8 outline-none">
      <header className="learn-header">
        <div>
          <h1 className="learn-title">The course</h1>
          <p className="learn-lead">
            Follow a robot from its first example to its final test in {course.modules.length} modules and{" "}
            {course.lessons.length} illustrated lessons. No code needed.
          </p>
        </div>
        {first ? (
          <p className="learn-actions">
            <Link href={`/learn/${first.slug}`} className="button button-primary">
              Start lesson 1 <Glyph name="arrow-right" size={17} />
            </Link>
            <ContinueLesson excludeHref={`/learn/${first.slug}`} />
          </p>
        ) : null}
      </header>

      <div className="learn-body">
        <SectionJump label="Jump to a module" items={links} />
        <div className="min-w-0">
          <CourseOutline course={course} ready={ready} />
          <CourseExtras course={course} />
        </div>
      </div>
    </main>
  );
}
