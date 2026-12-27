import { redirect } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { getCurrentUser } from "@/server/session";

// Invented sample tasks that show what the app is for.
const preview = [
  { title: "Sketch the new menu page", note: "Done", style: "bg-pine-soft text-pine", shift: "lg:mr-12" },
  { title: "Write the order form copy", note: "2 days late", style: "bg-danger-soft text-danger", shift: "lg:ml-10" },
  { title: "Test checkout on a phone", note: "In progress", style: "bg-signal-soft text-ink", shift: "lg:mr-6" },
];

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  if (await getCurrentUser()) redirect("/dashboard");

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-ink p-6 text-surface sm:p-12">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-24 size-96 rounded-full bg-pine opacity-60 blur-3xl"
        />
        <p className="relative flex items-center gap-2.5 text-2xl font-bold">
          <span className="flex size-10 items-center justify-center rounded-xl bg-signal text-ink">
            <Icon name="check" />
          </span>
          Trackline
        </p>
        <ul aria-hidden="true" className="relative hidden w-full max-w-md space-y-3 self-center lg:block">
          {preview.map((task) => (
            <li
              key={task.title}
              className={`flex animate-rise items-center justify-between gap-4 rounded-2xl bg-card px-5 py-4 text-ink shadow-lift ${task.shift}`}
            >
              <span className="font-bold">{task.title}</span>
              <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-bold ${task.style}`}>{task.note}</span>
            </li>
          ))}
        </ul>
        <p className="relative max-w-md text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
          See what is late <span className="rounded-md bg-signal px-1.5 text-ink">before</span> your client does.
        </p>
      </div>
      <main className="flex items-center justify-center px-4 py-10 sm:px-10">
        <div className="card w-full max-w-md animate-rise p-6 sm:p-9">{children}</div>
      </main>
    </div>
  );
}
