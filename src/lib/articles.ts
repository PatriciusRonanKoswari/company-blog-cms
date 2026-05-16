import type { Article, ArticleFormValues } from "@/types/article";
import { STORAGE_KEY, VALIDATION } from "@/lib/constants";

/** Default sample articles loaded on first initialization */

const sampleArticles: Article[] = [
  {
    id: "sample-1",
    title: "How We Build Better Digital Products",
    content:
      "A great digital product starts with understanding real user needs. In this article, we share how our team approaches product discovery, design, and engineering collaboration.",
    category: "Product",
    author: "Admin",
    status: "published",
    createdAt: new Date("2026-01-10").toISOString(),
    updatedAt: new Date("2026-01-10").toISOString(),
  },
  {
    id: "sample-2",
    title: "Why Clean Code Matters for Growing Teams",
    content:
      "Clean code helps teams move faster, reduce bugs, and make onboarding easier. This article explains simple habits that improve code maintainability in everyday development.",
    category: "Engineering",
    author: "Admin",
    status: "published",
    createdAt: new Date("2026-01-15").toISOString(),
    updatedAt: new Date("2026-01-15").toISOString(),
  },
];

/**
 * Check if localStorage is available and accessible
 * @returns {boolean} True if localStorage is available
 */
function canUseLocalStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

/**
 * Generate a unique ID using crypto.randomUUID() or fallback method
 * @returns {string} A unique identifier
 */
function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Retrieve all articles from localStorage, or initialize with sample articles if empty
 * @returns {Article[]} Array of all articles, or empty array if localStorage is unavailable
 */
export function getArticles(): Article[] {
  if (!canUseLocalStorage()) return [];

  try {
    const storedArticles = localStorage.getItem(STORAGE_KEY);

    if (!storedArticles) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleArticles));
      return sampleArticles;
    }

    return JSON.parse(storedArticles) as Article[];
  } catch {
    return [];
  }
}

/**
 * Retrieve a single article by its ID
 * @param {string} id - The article ID to search for
 * @returns {Article | null} The article if found, null otherwise
 */
export function getArticleById(id: string): Article | null {
  const articles = getArticles();
  return articles.find((article) => article.id === id) ?? null;
}

/**
 * Save articles to localStorage
 * @param {Article[]} articles - Array of articles to save
 */
export function saveArticles(articles: Article[]): void {
  if (!canUseLocalStorage()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
}

/**
 * Create a new article and save it to localStorage
 * @param {ArticleFormValues} values - Article form values
 * @returns {Article} The newly created article
 */
export function createArticle(values: ArticleFormValues): Article {
  const now = new Date().toISOString();

  const newArticle: Article = {
    id: generateId(),
    title: values.title.trim(),
    content: values.content.trim(),
    category: values.category.trim() || VALIDATION.CATEGORY.DEFAULT,
    author: values.author.trim() || VALIDATION.AUTHOR.DEFAULT,
    status: values.status,
    createdAt: now,
    updatedAt: now,
  };

  const articles = getArticles();
  saveArticles([newArticle, ...articles]);

  return newArticle;
}

/**
 * Update an existing article and save changes to localStorage
 * @param {string} id - The article ID to update
 * @param {ArticleFormValues} values - Updated article form values
 * @returns {Article | null} The updated article if found, null otherwise
 */
export function updateArticle(id: string, values: ArticleFormValues): Article | null {
  const articles = getArticles();
  const existingArticle = articles.find((article) => article.id === id);

  if (!existingArticle) return null;

  const updatedArticle: Article = {
    ...existingArticle,
    title: values.title.trim(),
    content: values.content.trim(),
    category: values.category.trim() || VALIDATION.CATEGORY.DEFAULT,
    author: values.author.trim() || VALIDATION.AUTHOR.DEFAULT,
    status: values.status,
    updatedAt: new Date().toISOString(),
  };

  const updatedArticles = articles.map((article) =>
    article.id === id ? updatedArticle : article
  );

  saveArticles(updatedArticles);

  return updatedArticle;
}

/**
 * Delete an article by its ID
 * @param {string} id - The article ID to delete
 */
export function deleteArticle(id: string): void {
  const articles = getArticles();
  const filteredArticles = articles.filter((article) => article.id !== id);
  saveArticles(filteredArticles);
}