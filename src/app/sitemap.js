import { publicRoutes } from "@/lib/routes";
import { site } from "@/data/site";
export default function sitemap() {
  return publicRoutes.map((path) => ({
    url: site.url + path,
    changeFrequency: path === "/" ? "weekly" : "monthly",
  }));
}
