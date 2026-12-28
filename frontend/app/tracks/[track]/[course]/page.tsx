import type { Metadata } from "next";
import Link from "next/link";
import { Roadmap } from "@/components/Roadmap";
import { ProgressMeter } from "@/components/Progress";
import { course, lessonHref, problemKeys, readLesson, writtenDays } from "@/lib/course";
import { allDays } from "@/lib/roadmap";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ track: course.track, course: course.slug }];
}

export const metadata: Metadata = { title: course.title, description: course.summary };

export default function CoursePage() {
  const keys = writtenDays.flatMap((day) => problemKeys(readLesson(day.day)));

  return (
    <>
      <section className="hero hero-small">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link href={`/tracks/${course.track}`}>Software Engineer</Link>{" "}
            <span aria-hidden="true">/</span> {course.title}
          </nav>
          <h1>{course.title}</h1>
          <p className="lead">{course.summary}</p>
          <ProgressMeter keys={keys} />
          <div className="actions">
            <Link href={lessonHref(writtenDays[0].day)} className="button button-primary">
              Start with day {writtenDays[0].day}
            </Link>
          </div>
        </div>
      </section>

      <section className="section container narrow">
        <h2>Roadmap</h2>
        <p className="muted">
          {allDays.length} lessons in four weeks. Your ticks and notes are stored in this browser only.
        </p>
        <Roadmap />
      </section>
    </>
  );
}
