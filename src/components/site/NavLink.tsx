"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  label: string;
  also?: string[];
}

export function NavLink({ href, label, also = [] }: NavLinkProps) {
  const pathname = usePathname();
  const current = [href, ...also].some((base) => pathname === base || pathname.startsWith(`${base}/`));
  return (
    <Link
      href={href}
      prefetch={false}
      aria-current={pathname === href ? "page" : current ? "true" : undefined}
      className="site-nav-link"
    >
      {label}
    </Link>
  );
}
