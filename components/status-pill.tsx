import type { JobStatus } from "@/lib/types";
import { cn, jobStatusClasses, jobStatusLabel } from "@/lib/utils";

export function StatusPill({ className, status }: { className?: string; status: JobStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
        jobStatusClasses(status),
        className,
      )}
    >
      {jobStatusLabel(status)}
    </span>
  );
}
