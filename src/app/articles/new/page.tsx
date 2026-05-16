"use client";

import { useRouter } from "next/navigation";
import { ArticleForm } from "@/components/articles/ArticleForm";
import { LinkButton } from "@/components/ui/LinkButton";
import { Container } from "@/components/layout/Container";
import { createArticle } from "@/lib/articles";
import type { ArticleFormValues } from "@/types/article";

export default function NewArticlePage() {
  const router = useRouter();

  function handleSubmit(values: ArticleFormValues) {
    const article = createArticle(values);
    router.push(`/articles/${article.id}`);
  }

  return (
    <Container className="space-y-8">
      <section>
        <LinkButton
          href="/articles"
          variant="back"
          aria-label="Go back to articles list"
        >
          ← Back to articles
        </LinkButton>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
          Create New Article
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          Fill in the article details below. Title and content are required.
        </p>
      </section>

      <ArticleForm submitLabel="Create Article" onSubmit={handleSubmit} />
    </Container>
  );
}