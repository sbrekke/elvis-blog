import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Blogg - Din Kilde til Innsikt",
    template: "%s | Blogg",
  },
  description: "En blogg om teknologi, produktivitet og digitale verktøy. Få innsikt, tips og anbefalinger.",
  keywords: ["blogg", "teknologi", "produktivitet", "digitale verktøy"],
  authors: [{ name: "Elvis" }],
  creator: "Elvis",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  openGraph: {
    type: "website",
    locale: "nb_NO",
    siteName: "Blogg",
    title: "Blogg - Din Kilde til Innsikt",
    description: "En blogg om teknologi, produktivitet og digitale verktøy.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogg - Din Kilde til Innsikt",
    description: "En blogg om teknologi, produktivitet og digitale verktøy.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nb"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-zinc-950">
        <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <a href="/" className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Blogg
              </a>
              <nav className="flex items-center gap-6">
                <a
                  href="/"
                  className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  Hjem
                </a>
                <a
                  href="/blog"
                  className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  Artikler
                </a>
              </nav>
            </div>
          </div>
        </header>
        <main className="flex-grow">{children}</main>
        <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                © {new Date().getFullYear()} Blogg. Alle rettigheter reservert.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="/rss.xml"
                  className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  RSS
                </a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
