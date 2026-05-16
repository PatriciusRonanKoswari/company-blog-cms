"use client";

import type { ChangeEvent } from "react";
import { UI } from "@/lib/constants";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export type ArticleSortOption = "newest" | "oldest" | "title";

type ArticleSearchBarProps = {
  search: string;
  sort: ArticleSortOption;
  onSearchChange: (value: string) => void;
  onSortChange: (value: ArticleSortOption) => void;
};

/**
 * Search and sort bar for articles
 * Allows users to search articles and sort by different criteria
 *
 * @param {string} search - Current search query
 * @param {ArticleSortOption} sort - Current sort option
 * @param {Function} onSearchChange - Callback when search changes
 * @param {Function} onSortChange - Callback when sort changes
 * @returns {JSX.Element} Search bar component
 */
export function ArticleSearchBar({
  search,
  sort,
  onSearchChange,
  onSortChange,
}: ArticleSearchBarProps) {
  function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
    onSortChange(event.target.value as ArticleSortOption);
  }

  return (
    <Card className="grid gap-4 p-4 md:grid-cols-[1fr_220px]">
      <Input
        label="Search articles"
        placeholder={UI.ARTICLE_SEARCH_PLACEHOLDER}
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <div className="space-y-2">
        <label htmlFor="sort" className="text-sm font-medium text-slate-800">
          Sort by
        </label>

        <select
          id="sort"
          value={sort}
          onChange={handleSortChange}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>
    </Card>
  );
}