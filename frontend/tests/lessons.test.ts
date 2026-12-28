import { expect, test } from "vitest";
import { problemKeys, readLesson, writtenDays } from "../lib/course";

test("every written day has a lesson with stable, unique problem IDs", () => {
  const all: string[] = [];
  for (const { day } of writtenDays) {
    const html = readLesson(day);
    const keys = problemKeys(html);
    const notes = [...html.matchAll(/data-note="([^"]+)"/g)].map((match) => match[1]);

    expect(keys.length, `day ${day}`).toBeGreaterThan(0);
    expect(keys.every((key) => key.startsWith(`d${day}-`)), `day ${day}`).toBe(true);
    expect(notes, `day ${day}`).toEqual(keys);
    all.push(...keys);
  }
  expect(new Set(all).size).toBe(all.length);
  expect(all).toHaveLength(199); // update when lessons are added
});
