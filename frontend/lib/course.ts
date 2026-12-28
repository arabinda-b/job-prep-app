import { readFileSync } from "node:fs";
import path from "node:path";
import { allDays } from "./roadmap";

// There is one course so far. Its lessons are read at build time only.
export const course = {
  track: "software-engineer",
  slug: "30-day-course",
  title: "30-day interview course",
  summary:
    "One lesson a day. Each teaches a topic from the ground up, solves problems with you, then gives you practice with hints and full solutions.",
};

export const courseHref = `/tracks/${course.track}/${course.slug}`;
export const writtenDays = allDays.filter((day) => day.written);
export const lessonHref = (day: number) => `${courseHref}/day-${day}`;

export function readLesson(day: number) {
  const file = `day-${String(day).padStart(2, "0")}.html`;
  return readFileSync(
    path.join(process.cwd(), "content/tracks", course.track, course.slug, "lessons", file),
    "utf8",
  );
}

/** IDs of the problems in a lesson, such as "d1-p1". Saved progress depends on them. */
export function problemKeys(html: string) {
  return [...html.matchAll(/data-key="([^"]+)"/g)].map((match) => match[1]);
}
