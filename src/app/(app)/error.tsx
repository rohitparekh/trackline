"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="space-y-4">
      <h1>This page could not load</h1>
      <p className="text-muted">Your saved work is safe. Try again, or come back in a few minutes.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
