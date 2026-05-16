"use client";

import { deleteArticle } from "@/lib/articles";
import { CONFIRMATION_MESSAGES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

type DeleteArticleButtonProps = {
  articleId: string;
  onDeleted?: (id: string) => void;
};

/**
 * Delete button component with confirmation dialog
 * Handles article deletion with user confirmation
 *
 * @param {string} articleId - The article ID to delete
 * @param {Function} onDeleted - Callback when article is deleted
 * @returns {JSX.Element} Delete button
 */
export function DeleteArticleButton({ articleId, onDeleted }: DeleteArticleButtonProps) {
  function handleDelete() {
    const confirmed = window.confirm(CONFIRMATION_MESSAGES.DELETE_ARTICLE);

    if (!confirmed) return;

    deleteArticle(articleId);
    onDeleted?.(articleId);
  }

  return (
    <Button
      variant="danger"
      onClick={handleDelete}
      aria-label="Delete this article"
    >
      Delete
    </Button>
  );
}