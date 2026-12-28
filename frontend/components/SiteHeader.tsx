import Link from "next/link";
import { siteName } from "@/lib/site";
import { tracks } from "@/lib/tracks";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-row">
        <Link href="/" className="brand">
          <span className="brand-mark">IP</span>
          {siteName}
        </Link>
        <nav className="nav" aria-label="Tracks">
          {tracks.map((track) => (
            <Link key={track.slug} href={`/tracks/${track.slug}`}>
              {track.title}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
