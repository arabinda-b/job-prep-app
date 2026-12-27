export type TrackOption = {
  title: string;
  description: string;
  href?: string; // leave out until the page exists; it then shows as "Coming soon"
};

export type Track = {
  slug: string;
  title: string;
  summary: string;
  isDefault?: boolean;
  options: TrackOption[];
};

export const tracks: Track[] = [
  {
    slug: "software-engineer",
    title: "Software Engineer",
    summary: "Data structures, algorithms, system design and behavioral rounds.",
    isDefault: true,
    options: [
      {
        title: "30-day interview course",
        description: "One lesson a day, with worked examples and practice problems.",
      },
    ],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    summary: "Building, evaluating and serving applications based on LLMs.",
    options: [
      {
        title: "AI engineering course",
        description: "RAG, evaluation, agents and LLM system design.",
      },
    ],
  },
  {
    slug: "backend-engineer",
    title: "Backend Engineer",
    summary: "APIs, databases, caching, queues and distributed systems.",
    options: [
      {
        title: "Backend engineering course",
        description: "API design, data modelling and scaling.",
      },
    ],
  },
];

export function getTrack(slug: string) {
  return tracks.find((track) => track.slug === slug);
}