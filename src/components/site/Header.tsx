import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { Mark } from "./Mark";
import { NavLink } from "./NavLink";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";

/** Course first; the experiments and running the code are optional extras. */
const LINKS: { href: string; label: string; also?: string[] }[] = [
  { href: "/learn", label: "Course" },
  { href: "/figures", label: "Figures" },
  { href: "/lab", label: "Experiments", also: ["/notes"] },
  { href: "/run-it-yourself", label: "Run it yourself" },
];

function Wordmark() {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="site-wordmark">
      <Mark />
      {site.name}
    </Link>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

function SiteLinks() {
  return LINKS.map((link) => (
    <Suspense key={link.href} fallback={<Link className="site-nav-link" prefetch={false} href={link.href}>{link.label}</Link>}>
      <NavLink {...link} />
    </Suspense>
  ));
}

export function Header() {
  return (
    <header className="site-header sticky top-0 z-40">
      <div className="page-frame flex h-full items-center justify-between gap-3">
        <Wordmark />
        <div className="site-nav">
          <nav aria-label="Site" className="desktop-nav">
            <SiteLinks />
          </nav>
          <a href={site.tutorialRepo} aria-label="Tutorial on GitHub" title="Tutorial on GitHub" className="site-github">
            <GitHubMark />
          </a>
          <ThemeToggle />
          <MobileNav>
            <SiteLinks />
            <a className="site-nav-link" href={site.tutorialRepo}><GitHubMark /> GitHub</a>
          </MobileNav>
        </div>
      </div>
    </header>
  );
}
