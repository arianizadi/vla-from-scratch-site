import { getCourse } from "@/lib/course";
import { RecentLessonLink } from "./RecentLesson";

/** Resolve the stored address against the current course, including any changes in lesson order. */
export function ContinueLesson({ excludeHref }: { excludeHref?: string }) {
  return <RecentLessonLink excludeHref={excludeHref} slugs={getCourse().lessons.map((lesson) => lesson.slug)} />;
}
