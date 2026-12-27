import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-20">
      <h1>Page not found</h1>
      <p className="text-muted">It may have been deleted, or you may not be assigned to that project.</p>
      <ButtonLink href="/projects">Go to projects</ButtonLink>
    </main>
  );
}
