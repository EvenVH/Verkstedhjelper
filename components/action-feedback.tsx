import type { ActionState } from "@/lib/forms";
import { cn } from "@/lib/utils";

export function ActionFeedback({
  className,
  state,
}: {
  className?: string;
  state: ActionState;
}) {
  if (!state.message) {
    return null;
  }

  return (
    <p
      className={cn(
        "rounded-2xl border px-3 py-2 text-sm",
        state.success
          ? "border-success/20 bg-success/10 text-success"
          : "border-danger/20 bg-danger/10 text-danger",
        className,
      )}
    >
      {state.message}
    </p>
  );
}
