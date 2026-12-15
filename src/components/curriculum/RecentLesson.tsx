"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

const key = "vla:last-lesson";

/** Only the last reading position is stored. Visiting a lesson does not mark it complete. */
export function useRememberLesson(slug?: string, section?: string) {
  useEffect(() => {
    if (!slug) return;
    try {
      localStorage.setItem(key, section ? `${slug}#${section}` : slug);
    } catch {
      // The course also works with storage disabled.
    }
  }, [slug, section]);
}

function readPosition() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

export function RecentLessonLink({ slugs, excludeHref }: { slugs: string[]; excludeHref?: string }) {
  const position = useSyncExternalStore(subscribe, readPosition, () => null);
  if (!position) return null;
  const [slug, section] = position.split("#");
  const index = slugs.indexOf(slug);
  if (index === -1) return null;
  const hash = section && /^(beat-\d+|math|edge-cases|takeaway|try-it|module-check)$/.test(section) ? `#${section}` : "";
  const href = `/learn/${slug}${hash}`;
  if (href === excludeHref) return null;
  return (
    <Link href={href} className="text-link continue-lesson">
      Resume lesson {index + 1}
    </Link>
  );
}
