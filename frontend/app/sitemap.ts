import type { MetadataRoute } from "next";
import { courseHref, lessonHref, writtenDays } from "@/lib/course";
import { siteUrl } from "@/lib/site";
import { tracks } from "@/lib/tracks";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...tracks.map((track) => `/tracks/${track.slug}`),
    courseHref,
    ...writtenDays.map((day) => lessonHref(day.day)),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
