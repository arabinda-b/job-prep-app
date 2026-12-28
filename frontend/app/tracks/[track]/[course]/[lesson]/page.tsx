import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OnThisPage } from "@/components/OnThisPage";
import { ProgressMeter } from "@/components/Progress";
import { course, courseHref, lessonHref, problemKeys, readLesson, writtenDays } from "@/lib/course";
import { renderLesson } from "@/lib/lesson";
import { roadmap } from "@/lib/roadmap";
import "./lesson.css";

type Props = { params: Promise<{ lesson: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return writtenDays.map((day) => ({
    track: course.track,
    course: course.slug,
    lesson: `day-${day.day}`,
  }));
}

async function findDay({ params }: Props) {
  const { lesson } = await params;
  const index = writtenDays.findIndex((day) => lesson === `day-${day.day}`);
  if (index < 0) notFound();
  return { index, day: writtenDays[index] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { day } = await findDay(props);
  return { title: `Day ${day.day}: ${day.title}` };
}

export default async function LessonPage(props: Props) {
  const { index, day } = await findDay(props);
  const html = readLesson(day.day);
  const { content, headings } = await renderLesson(html);
  const previous = writtenDays[index - 1];
  const next = writtenDays[index + 1];

  return (
    <div className="container lesson-layout">
      <aside className="lesson-side">
        <details className="side-box">
          <summary>All days</summary>
          <Link href={courseHref}>Course roadmap</Link>
          {roadmap.map((week) => (
            <details
              key={week.week}
              className="side-week"
              open={week.days.some((item) => item.day === day.day)}
            >
              <summary>
                Week {week.week}: {week.title}
              </summary>
              <ul>
                {week.days.filter((item) => item.written).map((item) => (
                  <li key={item.day}>
                    <Link
                      href={lessonHref(item.day)}
                      className={item.day === day.day ? "on" : ""}
                      aria-current={item.day === day.day ? "page" : undefined}
                    >
                      {item.day}. {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </details>
        <details className="side-box side-toc">
          <summary>On this page</summary>
          <OnThisPage key={day.day} headings={headings} />
        </details>
      </aside>

      <article className="lesson" key={day.day}>
        <ProgressMeter keys={problemKeys(html)} />
        {content}
        <nav className="pager" aria-label="Lessons">
          <Link href={previous ? lessonHref(previous.day) : courseHref}>
            <span>← Previous</span>
            {previous ? `Day ${previous.day}: ${previous.title}` : "Course roadmap"}
          </Link>
          <Link href={next ? lessonHref(next.day) : courseHref}>
            <span>Next →</span>
            {next ? `Day ${next.day}: ${next.title}` : "Course roadmap"}
          </Link>
        </nav>
      </article>
    </div>
  );
}
