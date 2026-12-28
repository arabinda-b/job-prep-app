import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { problemKeys, readLesson, writtenDays } from "@/lib/course";
import { allDays } from "@/lib/roadmap";
import { tracks } from "@/lib/tracks";

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "book", title: "Learn the idea", text: "Each topic is built up from the ground, with small examples first." },
  { icon: "code", title: "Follow worked examples", text: "Problems are solved step by step, from brute force to the better solution." },
  { icon: "target", title: "Practise on your own", text: "Try problems with hints first, and open the solution only when you need it." },
];

const problemCount = writtenDays.flatMap((day) => problemKeys(readLesson(day.day))).length;

const questions = [
  {
    q: "Where should I start?",
    a: "Start with the Software Engineer track. Its topics are also the base for the other two.",
  },
  {
    q: "What is available now?",
    a: `All ${allDays.length} lessons of the software engineering course, with worked examples, practice problems and solutions. The AI and backend content is planned.`,
  },
  {
    q: "How much time does the course take?",
    a: "Plan for about three hours a day. With ninety minutes, do the lesson and worked examples and keep practice for the weekend.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Interview preparation for engineers</p>
            <h1>
              Prepare with a plan, <span className="gradient-text">not a pile of problems</span>
            </h1>
            <p className="lead">
              Structured tracks that teach the patterns behind interview questions and how to explain your thinking.
            </p>
            <div className="actions">
              <Link href="/tracks/software-engineer" className="button button-primary">
                Explore the software track <Icon name="arrow" size={18} />
              </Link>
              <Link href="/tracks/software-engineer/30-day-course" className="button">
                View the 30-day roadmap
              </Link>
            </div>
            <dl className="stats">
              <div><dt>Tracks</dt><dd>{tracks.length}</dd></div>
              <div><dt>Days in the course</dt><dd>{allDays.length}</dd></div>
              <div><dt>Problems</dt><dd>{problemCount}</dd></div>
            </dl>
          </div>
          <figure className="code-window">
            <figcaption>
              <span className="dots" aria-hidden="true"><i /><i /><i /></span>
              two_sum.py
            </figcaption>
            <pre>
              <code>
                <span className="tok-k">def</span> <span className="tok-f">two_sum</span>(nums, target):{"\n"}
                {"    "}seen = {"{}"}{"\n"}
                {"    "}<span className="tok-k">for</span> i, x <span className="tok-k">in</span> enumerate(nums):{"\n"}
                {"        "}<span className="tok-k">if</span> target - x <span className="tok-k">in</span> seen:{"\n"}
                {"            "}<span className="tok-k">return</span> [seen[target - x], i]{"\n"}
                {"        "}seen[x] = i{"\n\n"}
                <span className="tok-c"># One pass: O(n) time, O(n) space</span>
              </code>
            </pre>
          </figure>
        </div>
      </section>

      <section className="section container">
        <h2>Choose your track</h2>
        <p className="muted">Pick the role you are interviewing for.</p>
        <ul className="grid">
          {tracks.map((track) => (
            <li key={track.slug} className="card card-link">
              <span className="icon-tile"><Icon name={track.icon} size={22} /></span>
              <h3>
                <Link href={`/tracks/${track.slug}`} className="stretched">{track.title}</Link>
              </h3>
              <p className="muted">{track.summary}</p>
              <ul className="chips">
                {track.topics.slice(0, 3).map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
              {track.isDefault && <span className="badge badge-accent">Start here</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="section container">
          <h2>How the course teaches</h2>
          <p className="muted">The same loop for every topic.</p>
          <ol className="grid">
            {steps.map((step) => (
              <li key={step.title} className="card">
                <span className="icon-tile"><Icon name={step.icon} size={22} /></span>
                <h3>{step.title}</h3>
                <p className="muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section container narrow">
        <h2>Common questions</h2>
        {questions.map((item) => (
          <details key={item.q} className="faq">
            <summary>{item.q}</summary>
            <p className="muted">{item.a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
