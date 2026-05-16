"use client";

import { useParams, useRouter } from "next/navigation";
import { deleteArticle, getArticleById } from "@/lib/articles";
import { formatDate } from "@/lib/utils";
import { CONFIRMATION_MESSAGES } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { Container } from "@/components/layout/Container";

export default function ArticleDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const article = getArticleById(params.id);

  function handleDelete() {
    if (!article) return;

    const confirmed = window.confirm(CONFIRMATION_MESSAGES.DELETE_ARTICLE);

    if (!confirmed) return;

    deleteArticle(article.id);
    router.push("/articles");
  }

  if (!article) {
    return (
      <Container>
        <Card className="text-center">
          <h1 className="text-2xl font-bold text-slate-950">Article not found</h1>

          <p className="mt-3 text-sm text-slate-600">
            The article may have been deleted or does not exist.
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
          href="/articles"
          variant="back"
          aria-label="Go back to articles list"
        >
          ← Back to articles
        </LinkButton>

        <div className="mt-5 flex flex-wrap gap-2">
          <Badge>{article.category}</Badge>

          <Badge variant={article.status === "published" ? "success" : "warning"}>
            {article.status}
          </Badge>
        </div>

        <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-slate-950">
          {article.title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
          <span>By {article.author}</span>
          <span>•</span>
          <span>Created {formatDate(article.createdAt)}</span>
          <span>•</span>
          <span>Updated {formatDate(article.updatedAt)}</span>
        </div>
      </section>

      <article>
        <Card className="p-8">
          <p className="whitespace-pre-wrap text-base leading-8 text-slate-700">
            {article.content}
          </p>
        </Card>
      </article>

      <div className="flex flex-wrap gap-3">
        <LinkButton
          href={`/articles/${article.id}/edit`}
          aria-label={`Edit article: ${article.title}`}
        >
          Edit Article
        </LinkButton>

        <Button
          variant="danger"
          onClick={handleDelete}
          aria-label={`Delete article: ${article.title}`}
        >
          Delete Article
        </Button>
      </div>
    </Container>
  );
}