import { Icon, type IconName } from "@/components/ui/icon";
import { statusLabels, taskStatuses } from "@/lib/validation";

type Status = (typeof taskStatuses)[number];

const styles: Record<Status, { icon: IconName; badge: string; bar: string }> = {
  TODO: { icon: "list", badge: "bg-line text-ink", bar: "bg-field/50" },
  IN_PROGRESS: { icon: "clock", badge: "bg-signal-soft text-ink", bar: "bg-signal" },
  DONE: { icon: "check", badge: "bg-pine-soft text-pine", bar: "bg-pine" },
};

type StatusTrackProps = { counts: Record<Status, number>; overdueCount: number };

/** A card for each status, and one bar that shows how the work is split. */
export function StatusTrack({ counts, overdueCount }: StatusTrackProps) {
  const total = taskStatuses.reduce((sum, status) => sum + counts[status], 0);

  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {taskStatuses.map((status) => (
          <Stat
            key={status}
            label={statusLabels[status]}
            value={counts[status]}
            icon={styles[status].icon}
            badge={styles[status].badge}
          />
        ))}
        <Stat label="Overdue" value={overdueCount} icon="alert" badge="bg-danger-soft text-danger" />
      </dl>

      <div className="card space-y-3 p-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-bold">Overall progress</p>
          <p className="text-sm text-muted">
            {counts.DONE} of {total} tasks done ({Math.round((counts.DONE / total) * 100)}%)
          </p>
        </div>
        <div aria-hidden="true" className="flex h-3 gap-1 overflow-hidden rounded-full">
          {[...taskStatuses].reverse().map((status) =>
            counts[status] === 0 ? null : (
              <div key={status} style={{ flexGrow: counts[status] }} className={`rounded-full ${styles[status].bar}`} />
            ),
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon, badge }: { label: string; value: number; icon: IconName; badge: string }) {
  return (
    <div className="card flex flex-col-reverse justify-end gap-1 p-5">
      <dt className="text-muted">{label}</dt>
      <dd className="flex items-start justify-between gap-2">
        <span className="text-4xl leading-none font-bold tabular-nums sm:text-5xl">{value}</span>
        <span className={`flex size-10 items-center justify-center rounded-xl ${badge}`}>
          <Icon name={icon} />
        </span>
      </dd>
    </div>
  );
}
