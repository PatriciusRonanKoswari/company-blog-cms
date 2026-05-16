import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LinkVariant = "primary" | "secondary" | "danger" | "ghost" | "back";

type LinkProps = {
  href: string;
  children: ReactNode;
  variant?: LinkVariant;
  className?: string;
  "aria-label"?: string;
};

const variants: Record<LinkVariant, string> = {
  primary: "bg-slate-950 text-white hover:bg-slate-800",
  secondary: "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50",
  danger: "text-red-600 hover:text-red-700",
  ghost: "text-slate-700 hover:bg-slate-100",
  back: "text-sm font-medium text-slate-500 hover:text-slate-950",
};

/**
 * Consistent Link component for navigation
 * Provides multiple variants for different use cases
 *
 * @param {string} href - Navigation URL
 * @param {ReactNode} children - Link content
 * @param {LinkVariant} variant - Link style variant
 * @param {string} className - Additional CSS classes
 * @param {string} aria-label - Accessibility label
 * @returns {JSX.Element} Link component
 */
export function LinkButton({
  href,
  children,
  variant = "primary",
  className,
  ...props
}: LinkProps) {
  const baseStyle =
    variant === "back" ? "" : "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition";

  return (
    <Link
      href={href}
      className={cn(baseStyle, variants[variant], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
