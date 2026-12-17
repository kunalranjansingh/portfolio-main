/**
 * Site-wide configuration — identity, contact and education.
 */

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Kunal Ranjan Singh",
  shortName: "Kunal",
  role: "Software Developer · AI Product Builder · Full-Stack Developer",
  title: "Kunal Ranjan Singh | Software Developer & AI Product Builder",
  description:
    "Computer Science and Engineering student, software developer, and product builder creating practical software solutions, AI-powered platforms, and scalable digital experiences.",
  location: "India",
  url: resolveSiteUrl(),

  email: "kunalranjan677@gmail.com",
  linkedin: "https://www.linkedin.com/in/kunal-ranjan-singh-13p18",
  github: "https://github.com/kunalranjansingh",

  /**
   * Optional status pill in the hero (e.g. "Open to internships").
   * Only set this if it is accurate — it is hidden while empty.
   */
  availability: "",

  education: {
    degree: "B.Tech in Computer Science and Engineering",
    short: "B.Tech CSE",
    school: "Arka Jain University",
    batch: "2023–2027",
    cgpa: "8.60",
  },
} as const;

/** Asset locations in /public. */
export const assets = {
  /** Background-removed cut-out (made locally from the supplied photo). */
  portrait: "/images/kunal-ranjan-singh-cutout.webp",
  /** Original photo, used for the ability card. */
  portraitOriginal: "/images/kunal-ranjan-singh.webp",
} as const;

export const timeZone = "Asia/Kolkata";
