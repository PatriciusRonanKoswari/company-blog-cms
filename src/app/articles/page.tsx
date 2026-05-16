"use client";

import { useMemo, useState } from "react";
import type { Article } from "@/types/article";
import { getArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleEmptyState } from "@/components/articles/ArticleEmptyState";
import {
  ArticleSearchBar,
  type ArticleSortOption,
} from "@/components/articles/ArticleSearchBar";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { Container } from "@/components/layout/Container";

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>(() => getArticles());
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<ArticleSortOption>("newest");

  const filteredArticles = useMemo(() => {
    const normalizedSearch = search.toLowerCase().trim();

    const result = articles.filter((article) => {
      const searchableText = [
        article.title,
        article.content,
        article.category,
        article.author,
        article.status,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedSearch);
    });

    return result.sort((a, b) => {
      if (sort === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }

      if (sort === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }

      return a.title.localeCompare(b.title);
    });
  }, [articles, search, sort]);

  function handleDeleted(id: string) {
    setArticles((currentArticles) =>
      currentArticles.filter((article) => article.id !== id)
    );
  }

  return (
    <Container className="space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Article Menu
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
            Company Articles
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Manage company blog posts. You can create, view, edit, delete, search,
            and sort articles.
          </p>
        </div>

        <LinkButton
          href="/articles/new"
          className="px-5 py-3"
          aria-label="Create a new article"
        >
          Create Article
        </LinkButton>
      </section>

      <ArticleSearchBar
        search={search}
        sort={sort}
        onSearchChange={setSearch}
        onSortChange={setSort}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Total Articles</p>
          <p className="mt-1 text-3xl font-bold text-slate-950">{articles.length}</p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Published</p>
          <p className="mt-1 text-3xl font-bold text-slate-950">
            {articles.filter((article) => article.status === "published").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Draft</p>
          <p className="mt-1 text-3xl font-bold text-slate-950">
            {articles.filter((article) => article.status === "draft").length}
          </p>
        </Card>
      </div>

      {filteredArticles.length > 0 ? (
        <section className="grid gap-5">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} onDeleted={handleDeleted} />
          ))}
        </section>
      ) : (
        <ArticleEmptyState />
      )}
    </Container>
  );
}