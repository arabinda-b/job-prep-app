import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { tracks } from "@/lib/tracks";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...tracks.map((track) => `/tracks/${track.slug}`)].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
