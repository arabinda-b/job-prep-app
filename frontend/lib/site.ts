export const siteName = "Interview Prep";
export const siteDescription =
  "Structured interview preparation for software, AI and backend engineers.";

// Vercel sets this at build time; the fallback is for local builds.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
