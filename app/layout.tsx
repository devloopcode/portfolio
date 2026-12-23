import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { THEME_SCRIPT } from "@/components/portfolio/theme";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_URL = "https://portfolio-three-liard-sawz2jnsjs.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohamed Idbenouakrim — ML Engineer",
    template: "%s | Mohamed Idbenouakrim",
  },
  description:
    "Machine learning engineer with 4+ years of full stack experience — FastAPI, gRPC, React — shipping models all the way to production. Based in Casablanca.",
  keywords: [
    "machine learning engineer",
    "ML engineer",
    "data science",
    "software engineer",
    "Node.js",
    "Python",
    "FastAPI",
    "React",
    "Casablanca",
    "Morocco",
  ],
  authors: [{ name: "Mohamed Idbenouakrim", url: SITE_URL }],
  creator: "Mohamed Idbenouakrim",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Mohamed Idbenouakrim",
    title: "Mohamed Idbenouakrim — ML Engineer",
    description:
      "Machine learning engineer with 4+ years of full stack experience — FastAPI, gRPC, React — shipping models all the way to production. Based in Casablanca.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Idbenouakrim — ML Engineer",
    description:
      "Machine learning engineer with 4+ years of full stack experience — FastAPI, gRPC, React — shipping models all the way to production. Based in Casablanca.",
  },
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Idbenouakrim",
  url: SITE_URL,
  email: "medidbenouakrim@gmail.com",
  jobTitle: "Machine Learning Engineer",
  description:
    "Machine learning engineer shipping models all the way to production.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Casablanca",
    addressCountry: "MA",
  },
  sameAs: [
    "https://github.com/devloopcode",
    "https://www.linkedin.com/in/mohamed-idbenouakrim-37528219a/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // THEME_SCRIPT may set data-theme before hydration
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full" suppressHydrationWarning>
        {/* Skip link — invisible until focused; lets keyboard users jump past nav */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-99999 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
