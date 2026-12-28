import Link from "next/link";
import { siteDescription, siteName } from "@/lib/site";
import { tracks } from "@/lib/tracks";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="brand">{siteName}</p>
          <p className="muted">{siteDescription}</p>
        </div>
        <nav aria-label="Footer">
          <p className="footer-title">Tracks</p>
          {tracks.map((track) => (
            <Link key={track.slug} href={`/tracks/${track.slug}`}>
              {track.title}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
