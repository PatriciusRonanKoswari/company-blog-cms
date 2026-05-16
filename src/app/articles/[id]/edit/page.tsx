"use client";

import { useParams, useRouter } from "next/navigation";
import type { ArticleFormValues } from "@/types/article";
import { ArticleForm } from "@/components/articles/ArticleForm";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { Container } from "@/components/layout/Container";
import { getArticleById, updateArticle } from "@/lib/articles";

export default function EditArticlePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const article = getArticleById(params.id);

  function handleSubmit(values: ArticleFormValues) {
    const updatedArticle = updateArticle(params.id, values);

    if (!updatedArticle) return;

    router.push(`/articles/${updatedArticle.id}`);
  }

  if (!article) {
    return (
      <Container>
        <Card className="text-center">
          <h1 className="text-2xl font-bold text-slate-950">Article not found</h1>

          <p className="mt-3 text-sm text-slate-600">
            The article you want to edit does not exist.
          </p>

          <LinkButton
            href="/articles"
            className="mt-5"
            aria-label="Go back to articles list"
          >
            Back to Articles
          </LinkButton>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="space-y-8">
      <section>
        <LinkButton
          href={`/articles/${article.id}`}
          variant="back"
          aria-label="Go back to article detail"
        >
          ← Back to article detail
        </LinkButton>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
          Edit Article
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          Update the article content and save your changes.
        </p>
      </section>

      <ArticleForm
        initialValues={article}
        submitLabel="Save Changes"
        onSubmit={handleSubmit}
      />
    </Container>
  );
}