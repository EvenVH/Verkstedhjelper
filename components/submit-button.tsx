"use client";

import { useFormStatus } from "react-dom";

import { cn } from "@/lib/utils";

const variants = {
  danger:
    "border border-danger/15 bg-danger px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-danger/20 hover:-translate-y-0.5 hover:bg-[#92271f] disabled:hover:translate-y-0",
  ghost:
    "border border-line bg-transparent px-4 py-3 text-sm font-semibold text-foreground hover:-translate-y-0.5 hover:bg-foreground/5 disabled:hover:translate-y-0",
  primary:
    "bg-accent px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 hover:-translate-y-0.5 hover:bg-[#b85f17] disabled:hover:translate-y-0",
  secondary:
    "border border-line bg-foreground px-4 py-3 text-sm font-semibold text-background shadow-lg shadow-foreground/10 hover:-translate-y-0.5 hover:bg-[#1c3143] disabled:hover:translate-y-0",
} as const;

export function SubmitButton({
  children,
  className,
  pendingText,
  variant = "primary",
}: {
  children: React.ReactNode;
  className?: string;
  pendingText: string;
  variant?: keyof typeof variants;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-2xl transition disabled:cursor-not-allowed disabled:opacity-70",
        variants[variant],
        className,
      )}
    >
      {pending ? pendingText : children}
    </button>
  );
}
