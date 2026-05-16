import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export function Textarea({
  label,
  error,
  className,
  id,
  name,
  ...props
}: TextareaProps) {
  const textareaId = id ?? name;

  return (
    <div className="space-y-2">
      {label ? (
        <label htmlFor={textareaId} className="text-sm font-medium text-slate-800">
          {label}
        </label>
      ) : null}

      <textarea
        id={textareaId}
        name={name}
        className={cn(
          "min-h-40 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-100",
          error && "border-red-400 focus:border-red-400 focus:ring-red-100",
          className
        )}
        {...props}
      />

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}