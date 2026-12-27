"use client";

import { useState, useTransition } from "react";
import { setTaskStatusAction } from "@/app/(app)/projects/actions";
import { statusLabels, taskStatuses } from "@/lib/validation";

const colours: Record<string, string> = {
  TODO: "bg-card",
  IN_PROGRESS: "bg-signal-soft",
  DONE: "bg-pine-soft",
};

type TaskStatusSelectProps = { projectId: string; taskId: string; title: string; status: string };

export function TaskStatusSelect({ projectId, taskId, title, status }: TaskStatusSelectProps) {
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const next = event.target.value;
    startTransition(async () => {
      const result = await setTaskStatusAction(projectId, taskId, next);
      setError(result.message);
    });
  }

  return (
    <div>
      <select
        aria-label={`Status of ${title}`}
        value={status}
        onChange={handleChange}
        disabled={pending}
        className={`min-h-11 cursor-pointer rounded-full border border-field/50 px-4 font-bold disabled:opacity-60 ${colours[status]}`}
      >
        {taskStatuses.map((value) => (
          <option key={value} value={value}>
            {statusLabels[value]}
          </option>
        ))}
      </select>
      {error && (
        <p role="alert" className="mt-1 text-sm font-bold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
