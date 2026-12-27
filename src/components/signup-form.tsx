"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { FormMessage } from "@/components/ui/form-message";
import { authClient } from "@/lib/auth-client";
import { MIN_PASSWORD_LENGTH } from "@/lib/validation";

export function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError(undefined);

    const result = await authClient.signUp.email({
      name: String(form.get("name")),
      email: String(form.get("email")),
      password: String(form.get("password")),
    });

    if (result.error) {
      setError(result.error.message ?? "Could not create the account. Try again.");
      setPending(false);
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    // "post" keeps the password out of the address bar if JavaScript has not loaded yet.
    <form method="post" onSubmit={handleSubmit} className="space-y-4">
      <FormMessage message={error} />
      <Field label="Name" name="name">
        {(props) => <input {...props} autoComplete="name" maxLength={100} required />}
      </Field>
      <Field label="Email" name="email">
        {(props) => <input {...props} type="email" autoComplete="email" required />}
      </Field>
      <Field label="Password" name="password" hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}>
        {(props) => (
          <input
            {...props}
            type="password"
            autoComplete="new-password"
            minLength={MIN_PASSWORD_LENGTH}
            required
          />
        )}
      </Field>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Creating account…" : "Sign up"}
      </Button>
    </form>
  );
}
