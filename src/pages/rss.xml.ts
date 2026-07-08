import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import config from "@/config";

export async function GET() {
  const posts = await getCollection("posts");
  return rss({
    title: config.site.title,
    description: config.site.description,
    site: config.site.url,
    items: posts.map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDatetime,
      link: `/posts/${post.id}/`,
    })),
  });
}
