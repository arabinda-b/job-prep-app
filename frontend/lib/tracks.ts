export type TrackOption = {
  title: string;
  description: string;
  href?: string; // leave out until the page exists; it then shows as "Coming soon"
};

export type Track = {
  slug: string;
  title: string;
  summary: string;
  icon: "code" | "spark" | "server";
  isDefault?: boolean;
  about: string;
  topics: string[];
  rounds: { name: string; detail: string }[];
  options: TrackOption[];
};

export const tracks: Track[] = [
  {
    slug: "software-engineer",
    title: "Software Engineer",
    summary: "Data structures, algorithms, system design and behavioral rounds.",
    icon: "code",
    isDefault: true,
    about:
      "For general software engineering roles. Interviews check that you can solve problems, write clear code and explain your thinking as you go.",
    topics: ["Arrays and hashing", "Two pointers", "Trees and graphs", "Dynamic programming", "System design", "Behavioral"],
    rounds: [
      { name: "Coding", detail: "One or two problems on data structures and algorithms." },
      { name: "System design", detail: "Design a service and discuss the trade-offs." },
      { name: "Behavioral", detail: "Stories about your past work and how you handle situations." },
    ],
    options: [
      {
        title: "30-day interview course",
        description: "One lesson a day, with worked examples and practice problems.",
        href: "/tracks/software-engineer/30-day-course",
      },
      { title: "Question bank", description: "Practice problems grouped by pattern." },
      { title: "Behavioral guide", description: "Prepare the stories interviewers ask for." },
    ],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    summary: "Building, evaluating and serving applications based on LLMs.",
    icon: "spark",
    about:
      "For roles that build products on large language models. Expect software engineering questions plus questions on retrieval, evaluation, agents and cost.",
    topics: ["LLM fundamentals", "Prompting", "RAG", "Evaluation", "Agents", "Serving and cost"],
    rounds: [
      { name: "Coding", detail: "Programming problems, often with data handling or API use." },
      { name: "LLM system design", detail: "Design an LLM feature, including retrieval and evaluation." },
      { name: "Project deep dive", detail: "Explain something you built, what failed and how you measured it." },
    ],
    options: [
      { title: "LLM fundamentals", description: "Tokens, context, sampling and prompting." },
      { title: "RAG and evaluation", description: "Retrieval quality and how to measure it." },
      { title: "Agents and system design", description: "Tools, workflows and production concerns." },
    ],
  },
  {
    slug: "backend-engineer",
    title: "Backend Engineer",
    summary: "APIs, databases, caching, queues and distributed systems.",
    icon: "server",
    about:
      "For roles that build and run services. Interviews look at how you design APIs, model data and keep a system reliable as it grows.",
    topics: ["API design", "SQL and data modelling", "Caching", "Queues", "Distributed systems", "Observability"],
    rounds: [
      { name: "Coding", detail: "Algorithm problems or a small service-style exercise." },
      { name: "System design", detail: "Design for scale, consistency and failure." },
      { name: "Databases and APIs", detail: "Schemas, indexes, transactions and interface design." },
    ],
    options: [
      { title: "APIs and data", description: "Interface design, schemas, indexes and transactions." },
      { title: "Scaling", description: "Caching, queues and load balancing." },
      { title: "Distributed systems", description: "Replication, consistency and failure handling." },
    ],
  },
];

export function getTrack(slug: string) {
  return tracks.find((track) => track.slug === slug);
}
