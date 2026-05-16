import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <main className={cn("mx-auto w-full max-w-6xl px-4 py-8", className)}>
      {children}
    </main>
  );
}