"use client";

import { useState } from "react";
import type { ArticleFormValues } from "@/types/article";
import { VALIDATION } from "@/lib/constants";

type FormErrors = Partial<Record<keyof ArticleFormValues, string>>;

/**
 * Custom hook for article form validation
 * Provides form state management and validation logic
 *
 * @param {ArticleFormValues} initialValues - Initial form values
 * @returns {Object} Form state and handlers
 */
export function useFormValidation(initialValues: ArticleFormValues) {
  const [values, setValues] = useState<ArticleFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  /**
   * Update a single form field and clear its error
   */
  function updateField<K extends keyof ArticleFormValues>(
    key: K,
    value: ArticleFormValues[K]
  ) {
    setValues((currentValues) => ({
      ...currentValues,
      [key]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [key]: undefined,
    }));
  }

  /**
   * Validate all form fields
   * @returns {boolean} True if all fields are valid
   */
  function validateForm(): boolean {
    const nextErrors: FormErrors = {};

    // Validate title
    if (!values.title.trim()) {
      nextErrors.title = "Title is required.";
    } else if (values.title.trim().length < VALIDATION.TITLE.MIN_LENGTH) {
      nextErrors.title = `Title must be at least ${VALIDATION.TITLE.MIN_LENGTH} characters.`;
    } else if (values.title.trim().length > VALIDATION.TITLE.MAX_LENGTH) {
      nextErrors.title = `Title must not exceed ${VALIDATION.TITLE.MAX_LENGTH} characters.`;
    }

    // Validate content
    if (!values.content.trim()) {
      nextErrors.content = "Content is required.";
    } else if (values.content.trim().length < VALIDATION.CONTENT.MIN_LENGTH) {
      nextErrors.content = `Content must be at least ${VALIDATION.CONTENT.MIN_LENGTH} characters.`;
    } else if (values.content.trim().length > VALIDATION.CONTENT.MAX_LENGTH) {
      nextErrors.content = `Content must not exceed ${VALIDATION.CONTENT.MAX_LENGTH} characters.`;
    }

    // Validate category
    if (!values.category.trim()) {
      nextErrors.category = "Category is required.";
    }

    // Validate author
    if (!values.author.trim()) {
      nextErrors.author = "Author is required.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  /**
   * Reset form to initial values and clear errors
   */
  function resetForm() {
    setValues(initialValues);
    setErrors({});
  }

  return {
    values,
    errors,
    updateField,
    validateForm,
    resetForm,
  };
}
