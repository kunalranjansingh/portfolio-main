export type Project = {
  slug: string;
  name: string;
  /** Short label for the brass door plate. */
  plate: string;
  category: string;
  description: string;
  features: string[];
  /** Only list technologies that are verified for this project. Hidden while empty. */
  tech: string[];
  url: string;
  /** Screenshot path in /public. */
  image: string;
  imageAlt: string;
  /** Door paint colour. */
  color: string;
};

export const projects: Project[] = [
  {
    slug: "docmirror",
    name: "The Doc Mirror",
    plate: "The Doc\nMirror",
    category: "AI Doctor Visibility & SEO Platform",
    description:
      "An AI-powered visibility platform that helps medical practices understand how they appear across Google Search, Google Maps, and AI assistants.",
    features: [
      "Doctor Visibility Score",
      "AI search visibility analysis",
      "Google Search & Maps analysis",
      "Competitor insights",
      "Automated audit reports",
      "Actionable SEO recommendations",
    ],
    tech: [],
    url: "https://www.thedocmirror.com/",
    image: "/images/projects/docmirror.png",
    imageAlt: "The Doc Mirror homepage, showing its AI visibility check for medical practices",
    color: "#1f3a4d",
  },
  {
    slug: "aeomirror",
    name: "AEOMirror",
    plate: "AEO\nMirror",
    category: "AI Visibility & Analytics Platform",
    description:
      "An analytics platform focused on understanding how brands receive visibility and traffic from AI-powered discovery platforms.",
    features: [
      "Google Analytics 4 integration",
      "AI referral traffic tracking",
      "AI source classification",
      "Website analytics",
      "Engagement insights",
    ],
    tech: [],
    url: "https://aeomirror.vercel.app/",
    image: "/images/projects/aeomirror.png",
    imageAlt: "AEOMirror homepage, asking whether AI is recommending you or your competitor",
    color: "#4a3445",
  },
  {
    slug: "gmbmirror",
    name: "GMBMirror",
    plate: "GMB\nMirror",
    category: "Google Business Profile & AI Growth Platform",
    description:
      "An AI-assisted platform designed to simplify Google Business Profile management and help businesses strengthen their online presence.",
    features: [
      "Google Business Profile integration",
      "AI-assisted review replies",
      "Review management",
      "Business profile management",
      "Posts & scheduling",
      "Business insights",
    ],
    tech: [],
    url: "https://gmbmirror.com/",
    image: "/images/projects/gmbmirror.png",
    imageAlt: "GMBMirror homepage, showing how Google and AI describe a local business",
    color: "#6b7d68",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
