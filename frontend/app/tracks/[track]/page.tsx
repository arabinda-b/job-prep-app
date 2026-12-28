import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Roadmap } from "@/components/Roadmap";
import { getTrack, tracks } from "@/lib/tracks";

type Props = { params: Promise<{ track: string }> };

// Only the tracks listed in lib/tracks.ts exist. Any other URL is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return tracks.map((track) => ({ track: track.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const track = getTrack((await params).track);
  return { title: track?.title, description: track?.summary };
}

export default async function TrackPage({ params }: Props) {
  const track = getTrack((await params).track);
  if (!track) notFound();

  return (
    <>
      <section className="hero hero-small">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> {track.title}
          </nav>
          <h1>{track.title} interviews</h1>
          <p className="lead">{track.about}</p>
          <ul className="chips">
            {track.topics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </div>
      </section>

      <section className="section container">
        <h2>Ways to prepare</h2>
        <ul className="grid">
          {track.options.map((option) => (
            <li key={option.title} className={option.href ? "card card-link" : "card"}>
              <span className="icon-tile"><Icon name={track.icon} size={22} /></span>
              <h3>
                {option.href ? (
                  <Link href={option.href} className="stretched">{option.title}</Link>
                ) : (
                  option.title
                )}
              </h3>
              <p className="muted">{option.description}</p>
              {!option.href && <span className="badge">Coming soon</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="section container">
          <h2>What to expect</h2>
          <p className="muted">Common rounds. The exact loop differs between companies.</p>
          <ol className="grid">
            {track.rounds.map((round, index) => (
              <li key={round.name} className="card">
                <span className="step-number">{index + 1}</span>
                <h3>{round.name}</h3>
                <p className="muted">{round.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {track.slug === "software-engineer" && (
        <section id="roadmap" className="section container narrow">
          <h2>30-day roadmap</h2>
          <p className="muted">
            The course outline. Written lessons are being moved into this site.
          </p>
          <Roadmap />
        </section>
      )}
    </>
  );
}
