import { Metadata } from "next";
import { getAllArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";

export const metadata: Metadata = {
  title: "Artikler",
  description: "Utforsk alle våre artikler om teknologi, produktivitet og digitale verktøy.",
  openGraph: {
    title: "Artikler | Blogg",
    description: "Utforsk alle våre artikler om teknologi, produktivitet og digitale verktøy.",
  },
};

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
            Alle Artikler
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            {articles.length} {articles.length === 1 ? "artikkel" : "artikler"} om teknologi, produktivitet og digitale verktøy.
          </p>
        </div>

        {articles.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-zinc-500 dark:text-zinc-400">
              Ingen artikler publisert ennå. Kom tilbake senere!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
