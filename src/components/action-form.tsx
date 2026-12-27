"use client";

import { startTransition, useActionState } from "react";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import type { FormState } from "@/lib/form-state";

type ActionFormProps = {
  action: (previous: FormState, form: FormData) => Promise<FormState>;
  submitLabel: string;
  children: (fieldErrors: NonNullable<FormState["fieldErrors"]>) => React.ReactNode;
};

/** A form that runs a server action and shows the errors it returns. */
export function ActionForm({ action, submitLabel, children }: ActionFormProps) {
  const [state, runAction, pending] = useActionState(action, {});

  // Submitting by hand stops React from clearing the form,
  // so people keep what they typed when there is an error.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(() => runAction(form));
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-5 sm:p-7">
      <FormMessage message={state.message} />
      {children(state.fieldErrors ?? {})}
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
