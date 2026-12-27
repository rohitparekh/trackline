"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";
import type { FormState } from "@/lib/form-state";

type DeleteButtonProps = {
  label: string;
  question: string;
  action: () => Promise<FormState>;
};

export function DeleteButton({ label, question, action }: DeleteButtonProps) {
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!window.confirm(question)) return;
    startTransition(async () => {
      const result = await action();
      setError(result?.message);
    });
  }

  return (
    <div className="space-y-3">
      <FormMessage message={error} />
      <Button variant="danger" onClick={handleClick} disabled={pending}>
        {pending ? "Deleting…" : label}
      </Button>
    </div>
  );
}
