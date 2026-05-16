"use client";

import type { Article } from "@/types/article";
import { formatDate, truncateText } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { DeleteArticleButton } from "@/components/articles/DeleteArticleButton";

type ArticleCardProps = {
  article: Article;
  onDeleted?: (id: string) => void;
};

/**
 * Article card component for displaying article preview with actions
 * Shows article title, category, status, and provides view, edit, delete actions
 *
 * @param {Article} article - Article data to display
 * @param {Function} onDeleted - Callback when article is deleted
 * @returns {JSX.Element} Article card
 */
export function ArticleCard({ article, onDeleted }: ArticleCardProps) {
  return (
    <Card className="transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{article.category}</Badge>

            <Badge variant={article.status === "published" ? "success" : "warning"}>
              {article.status}
            </Badge>
          </div>

          <LinkButton
            href={`/articles/${article.id}`}
            variant="ghost"
            className="!inline text-xl font-bold tracking-tight hover:!bg-transparent hover:text-slate-700"
            aria-label={`Read article: ${article.title}`}
          >
            {article.title}
          </LinkButton>
        </div>

        <p className="text-sm text-slate-500">{formatDate(article.createdAt)}</p>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">
        {truncateText(article.content)}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <LinkButton
          href={`/articles/${article.id}`}
          className="px-4 py-2"
          aria-label={`View article: ${article.title}`}
        >
          View
        </LinkButton>

        <LinkButton
          href={`/articles/${article.id}/edit`}
          variant="secondary"
          className="px-4 py-2"
          aria-label={`Edit article: ${article.title}`}
        >
          Edit
        </LinkButton>

        <DeleteArticleButton articleId={article.id} onDeleted={onDeleted} />
      </div>
    </Card>
  );
}