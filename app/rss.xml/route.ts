import { getAllArticles } from "@/lib/articles";
import RSS from "rss";

export const dynamic = "force-static";

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  
  const feed = new RSS({
    title: "Blogg - Din Kilde til Innsikt",
    description: "En blogg om teknologi, produktivitet og digitale verktøy.",
    site_url: siteUrl,
    feed_url: `${siteUrl}/rss.xml`,
    language: "nb",
    image_url: `${siteUrl}/og-image.png`,
    pubDate: new Date(),
    copyright: `© ${new Date().getFullYear()} Blogg`,
  });

  const articles = getAllArticles();

  articles.forEach((article) => {
    feed.item({
      title: article.title,
      description: article.description,
      url: `${siteUrl}/blog/${article.slug}`,
      guid: article.slug,
      date: article.date,
      author: article.author,
      categories: article.tags,
    });
  });

  return new Response(feed.xml({ indent: true }), {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
