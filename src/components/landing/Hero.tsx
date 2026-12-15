import Link from "next/link";
import { ContinueLesson } from "@/components/curriculum/ContinueLesson";
import { Glyph } from "@/components/ui/Glyph";
import { HeroAnimation } from "./HeroAnimation";

export function Hero({ firstHref }: { firstHref?: string }) {
  return (
    <section aria-labelledby="hero-title" className="cover">
      <div className="page-frame hero">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">How robots<br /> learn to act</h1>
          <p className="hero-lead">
            A vision-language-action (VLA) model learns by copying demonstrations. Change the instruction to see how
            the robot connects words to objects and motion.
          </p>
          <div className="hero-actions">
            {firstHref ? (
              <Link href={firstHref} className="button button-primary">
                Start lesson 1 <Glyph name="arrow-right" size={18} />
              </Link>
            ) : null}
            <Link href="/learn" className="button">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 5C7.5 3 4.5 3 1.5 3.5v13c3-.5 6-.5 8.5 1 2.5-1.5 5.5-1.5 8.5-1v-13C15.5 3 12.5 3 10 5Zm0 0v12" />
              </svg>
              All lessons
            </Link>
          </div>
          <div className="hero-note">
            <ContinueLesson excludeHref={firstHref} />
            <span>Free to follow. No coding experience needed.</span>
          </div>
        </div>
        <HeroAnimation />
      </div>
    </section>
  );
}
