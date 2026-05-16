import Link from "next/link";

export function ArticleEmptyState() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <p className="text-lg font-semibold text-slate-900">No articles found</p>

      <p className="mt-2 text-sm text-slate-500">
        Start by creating your first company blog article.
      </p>

      <Link
        href="/articles/new"
        className="mt-5 inline-flex rounded-xl bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        Create Article
      </Link>
    </div>
  );
}