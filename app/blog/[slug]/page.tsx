import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleSlugs, getArticleBySlug, getArticleContent } from "@/lib/articles";
import ArticleContent from "@/components/ArticleContent";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getArticleSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Artikkel ikke funnet",
    };
  }

  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.author }],
    keywords: article.tags,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      tags: article.tags,
      images: article.coverImage ? [{ url: article.coverImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const content = await getArticleContent(slug);

  const formattedDate = new Date(article.date).toLocaleDateString("nb-NO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Article Header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 mb-4">
            <time dateTime={article.date}>{formattedDate}</time>
            <span>•</span>
            <span>{article.readingTime} min lesning</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
            {article.title}
          </h1>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400">
            {article.description}
          </p>
          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Cover Image */}
        {article.coverImage && (
          <div className="mb-10">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-auto rounded-xl"
            />
          </div>
        )}

        {/* Article Content */}
        <div className="prose-wrapper">
          <ArticleContent content={content} />
        </div>

        {/* Article Footer */}
        <footer className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between">
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
              Skrevet av <span className="font-medium text-zinc-900 dark:text-zinc-100">{article.author}</span>
            </div>
            <a
              href="/blog"
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              ← Tilbake til artikler
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
