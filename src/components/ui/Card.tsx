import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Reusable card component with consistent styling
 * Used for displaying article cards, stats, and other content containers
 *
 * @param {ReactNode} children - Card content
 * @param {string} className - Additional CSS classes
 * @returns {JSX.Element} Card component
 */
export function Card({ children, className }: CardProps) {
  return (
    <div className={cn("rounded-3xl border border-slate-200 bg-white p-6 shadow-sm", className)}>
      {children}
    </div>
  );
}
