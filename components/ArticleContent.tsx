'use client';

import { useEffect, useState } from 'react';

interface ArticleContentProps {
  content: string;
}

export default function ArticleContent({ content }: ArticleContentProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full mb-4"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6 mb-4"></div>
      </div>
    );
  }

  return (
    <div
      className="prose prose-zinc dark:prose-invert max-w-none
        prose-headings:font-semibold prose-headings:text-zinc-900 dark:prose-headings:text-zinc-100
        prose-h1:text-3xl prose-h1:mb-6
        prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
        prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
        prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-p:leading-relaxed
        prose-a:text-zinc-900 dark:prose-a:text-zinc-100 prose-a:underline prose-a:underline-offset-4 prose-a:decoration-zinc-400 hover:prose-a:decoration-zinc-900 dark:hover:prose-a:decoration-zinc-100
        prose-strong:text-zinc-900 dark:prose-strong:text-zinc-100
        prose-ul:list-disc prose-ul:pl-6 prose-li:text-zinc-600 dark:prose-li:text-zinc-400
        prose-ol:list-decimal prose-ol:pl-6
        prose-blockquote:border-l-4 prose-blockquote:border-zinc-300 dark:prose-blockquote:border-zinc-700 prose-blockquote:pl-4 prose-blockquote:italic
        prose-code:text-zinc-800 dark:prose-code:text-zinc-200 prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
        prose-pre:bg-zinc-900 prose-pre:text-zinc-100 prose-pre:p-4 prose-pre:rounded-lg prose-pre:overflow-x-auto
        prose-img:rounded-lg prose-img:my-8
        prose-hr:border-zinc-200 dark:prose-hr:border-zinc-800"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
