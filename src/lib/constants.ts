/**
 * Application constants
 */

export const STORAGE_KEY = "company-blog-cms-articles";

export const VALIDATION = {
  TITLE: {
    MIN_LENGTH: 5,
    MAX_LENGTH: 200,
  },
  CONTENT: {
    MIN_LENGTH: 20,
    MAX_LENGTH: 5000,
  },
  CATEGORY: {
    MIN_LENGTH: 1,
    DEFAULT: "General",
  },
  AUTHOR: {
    MIN_LENGTH: 1,
    DEFAULT: "Admin",
  },
} as const;

export const CONFIRMATION_MESSAGES = {
  DELETE_ARTICLE: "Are you sure you want to delete this article?",
} as const;

export const UI = {
  SORT_OPTIONS: ["newest", "oldest", "title"] as const,
  ARTICLE_SEARCH_PLACEHOLDER: "Search by title, content, category, or author...",
  TRUNCATE_LENGTH: 140,
} as const;
