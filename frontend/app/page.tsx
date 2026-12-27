import Link from "next/link";
import { tracks } from "@/lib/tracks";

export default function HomePage() {
  return (
    <>
      <h1>Prepare for your next interview</h1>
      <p>Pick a track. Start with Software Engineer if you are not sure.</p>
      <ul className="cards">
        {tracks.map((track) => (
          <li key={track.slug} className="card">
            <h2>
              <Link href={`/tracks/${track.slug}`}>{track.title}</Link>
            </h2>
            <p>{track.summary}</p>
            {track.isDefault && <span className="tag">Start here</span>}
          </li>
        ))}
      </ul>
    </>
  );
}