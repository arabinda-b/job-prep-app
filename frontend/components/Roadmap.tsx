import Link from "next/link";
import { lessonHref, problemKeys, readLesson } from "@/lib/course";
import { roadmap } from "@/lib/roadmap";
import { DayProgress } from "./Progress";

export function Roadmap() {
  return (
    <div className="roadmap">
      {roadmap.map((week) => (
        <details key={week.week} className="week" open={week.week === 1}>
          <summary>
            <span className="week-number">Week {week.week}</span>
            <span className="week-title">{week.title}</span>
          </summary>
          <p className="muted">{week.summary}</p>
          <ol className="days">
            {week.days.map((day) => (
              <li key={day.day}>
                <span className="day-number">{day.day}</span>
                {day.written ? (
                  <>
                    <Link href={lessonHref(day.day)}>{day.title}</Link>
                    <DayProgress keys={problemKeys(readLesson(day.day))} />
                  </>
                ) : (
                  <>
                    <span>{day.title}</span>
                    <span className="badge">Planned</span>
                  </>
                )}
              </li>
            ))}
          </ol>
        </details>
      ))}
    </div>
  );
}
