import { Icon } from "@/components/ui/icon";

type EmptyStateProps = { title: string; children: React.ReactNode };

export function EmptyState({ title, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line bg-card/60 px-5 py-12 text-center">
      <span className="mb-1 flex size-12 items-center justify-center rounded-full bg-pine-soft text-pine">
        <Icon name="list" />
      </span>
      <p className="text-lg font-bold">{title}</p>
      <div className="text-muted">{children}</div>
    </div>
  );
}
