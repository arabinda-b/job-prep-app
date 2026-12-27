import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
      <h1>{track.title}</h1>
      <p>{track.summary}</p>
      <h2>Ways to prepare</h2>
      <ul className="cards">
        {track.options.map((option) => (
          <li key={option.title} className="card">
            <h3>
              {option.href ? (
                <Link href={option.href}>{option.title}</Link>
              ) : (
                option.title
              )}
            </h3>
            <p>{option.description}</p>
            {!option.href && <span className="tag">Coming soon</span>}
          </li>
        ))}
      </ul>
    </>
  );
}