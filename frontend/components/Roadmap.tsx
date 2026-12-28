import { roadmap } from "@/lib/roadmap";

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
                <span>{day.title}</span>
                <span className={day.written ? "badge badge-ok" : "badge"}>
                  {day.written ? "Written" : "Planned"}
                </span>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </div>
  );
}
