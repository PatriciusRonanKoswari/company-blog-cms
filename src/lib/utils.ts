import { UI } from "@/lib/constants";

/**
 * Merge multiple CSS class names conditionally
 * Filters out falsy values like false, null, undefined
 * @param {Array} classes - Array of class names or falsy values
 * @returns {string} Merged class names separated by space
 * @example
 * cn("px-4", isActive && "bg-slate-950", undefined) // "px-4 bg-slate-950"
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Format a date string to localized format (Indonesia)
 * @param {string} dateValue - ISO date string
 * @returns {string} Formatted date string (e.g., "16 Mei 2026")
 */
export function formatDate(dateValue: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(dateValue));
}

/**
 * Truncate text to a maximum length and add ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length (default: 140)
 * @returns {string} Truncated text with ellipsis if exceeded
 * @example
 * truncateText("Hello world", 5) // "Hello..."
 */
export function truncateText(text: string, maxLength = UI.TRUNCATE_LENGTH): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}