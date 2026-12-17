import type { Metadata, Viewport } from "next";
import { Geist_Mono, Onest } from "next/font/google";
import { DoorTransitionProvider } from "@/components/doors/DoorTransition";
import { ContactFooter } from "@/components/layout/ContactFooter";
import { Header } from "@/components/layout/Header";
import { RequestProvider } from "@/components/request/RequestModal";
import { BackToTop } from "@/components/ui/BackToTop";
import { MotionProvider } from "@/components/ui/motion";
import { PullCord } from "@/components/ui/PullCord";
import { site } from "@/lib/site";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Kunal Ranjan Singh",
    "Kunal Singh",
    "software developer",
    "full-stack developer",
    "AI product builder",
    "Next.js",
    "React",
    "Node.js",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#e8e4e0",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Software Developer",
  email: site.email,
  image: `${site.url}/images/kunal-ranjan-singh.webp`,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: site.education.school },
  knowsAbout: ["Software Development", "Full-Stack Development", "AI Products", "Next.js", "Node.js"],
  sameAs: [site.github, site.linkedin].filter(Boolean),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${onest.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <noscript
          dangerouslySetInnerHTML={{
            __html: "<style>[style*='opacity:0'],[style*='opacity: 0']{opacity:1!important;transform:none!important}</style>",
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-invert focus:px-5 focus:py-3 focus:text-sm focus:text-on-invert"
        >
          Skip to content
        </a>
        <MotionProvider>
          <DoorTransitionProvider>
            <RequestProvider>
              <Header />
              <PullCord />
              <main id="main">{children}</main>
              <ContactFooter />
              <BackToTop />
            </RequestProvider>
          </DoorTransitionProvider>
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
