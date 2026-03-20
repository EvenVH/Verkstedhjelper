import { signOutAction } from "@/lib/actions/auth";

import { SubmitButton } from "@/components/submit-button";

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <SubmitButton pendingText="Logger ut" variant="secondary" className="w-full sm:w-auto">
        Logg ut
      </SubmitButton>
    </form>
  );
}
