import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Manrope } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { RevealOnHash } from "@/components/ui/RevealOnHash";
import { site } from "@/lib/site";
import { THEME_COLORS, THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Every route is prerendered; a change that adds request-time rendering fails the build.
export const ensureStatic = "navigation";

/** A broad face for headings, numbers, and the wordmark. */
const display = Manrope({
  subsets: ["latin"],
  variable: "--font-headline",
  display: "swap",
});

/** Reading and interface: drawn for legibility, which suits a site that teaches. */
const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  style: "normal",
  variable: "--font-body",
  display: "swap",
  // next/font has no metrics for this family, so it cannot size a fallback; say which one to use.
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  adjustFontFallback: false,
});

// Only request the italic face on pages that actually use emphasis.
const emphasis = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  style: "italic",
  preload: false,
  variable: "--font-emphasis",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  display: "swap",
  adjustFontFallback: false,
});

/** Tokens, ids and code: the same family, monospaced. */
const code = Atkinson_Hyperlegible_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: "/",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // The page runs under the iPhone's status bar; the opaque header covers it (--safe-top).
  viewportFit: "cover",
  // Before scripts run, the chrome follows the system; the theme toggle then sets both to its theme.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${emphasis.variable} ${code.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <RevealOnHash />
      </body>
    </html>
  );
}
