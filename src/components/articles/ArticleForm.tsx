"use client";

import type { Article, ArticleFormValues, ArticleStatus } from "@/types/article";
import { VALIDATION } from "@/lib/constants";
import { useFormValidation } from "@/hooks/useFormValidation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

type ArticleFormProps = {
  initialValues?: Article;
  submitLabel: string;
  onSubmit: (values: ArticleFormValues) => void;
};

const defaultValues: ArticleFormValues = {
  title: "",
  content: "",
  category: VALIDATION.CATEGORY.DEFAULT,
  author: VALIDATION.AUTHOR.DEFAULT,
  status: "published",
};

/**
 * Article form component for creating and editing articles
 * Uses custom useFormValidation hook for state management and validation
 *
 * @param {Article | undefined} initialValues - Initial form values for editing
 * @param {string} submitLabel - Label for submit button
 * @param {Function} onSubmit - Callback when form is submitted
 * @returns {JSX.Element} Article form
 */
export function ArticleForm({ initialValues, submitLabel, onSubmit }: ArticleFormProps) {
  const { values, errors, updateField, validateForm } = useFormValidation({
    title: initialValues?.title ?? defaultValues.title,
    content: initialValues?.content ?? defaultValues.content,
    category: initialValues?.category ?? defaultValues.category,
    author: initialValues?.author ?? defaultValues.author,
    status: initialValues?.status ?? defaultValues.status,
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateForm()) return;

    onSubmit(values);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <Input
        label="Title"
        placeholder="Example: How We Build Better Products"
        value={values.title}
        error={errors.title}
        onChange={(event) => updateField("title", event.target.value)}
      />

      <Textarea
        label="Content"
        placeholder="Write the article content here..."
        value={values.content}
        error={errors.content}
        onChange={(event) => updateField("content", event.target.value)}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Input
          label="Category"
          placeholder="Engineering"
          value={values.category}
          error={errors.category}
          onChange={(event) => updateField("category", event.target.value)}
        />

        <Input
          label="Author"
          placeholder="Admin"
          value={values.author}
          error={errors.author}
          onChange={(event) => updateField("author", event.target.value)}
        />

        <div className="space-y-2">
          <label htmlFor="status" className="text-sm font-medium text-slate-800">
            Status
          </label>

          <select
            id="status"
            value={values.status}
            onChange={(event) =>
              updateField("status", event.target.value as ArticleStatus)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}