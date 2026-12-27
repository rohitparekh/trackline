import Link from "next/link";
import { AvatarStack } from "@/components/ui/avatar";

type ProjectCardProps = {
  project: {
    id: string;
    name: string;
    description: string;
    memberNames: string[];
    taskCount: number;
    doneCount: number;
  };
};

export function ProjectCard({ project }: ProjectCardProps) {
  const percent = project.taskCount ? Math.round((project.doneCount / project.taskCount) * 100) : 0;

  return (
    <li className="card relative flex flex-col gap-4 p-5 transition hover:-translate-y-0.5 hover:border-pine hover:shadow-lift">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-pine-soft text-xl font-bold text-pine"
        >
          {project.name.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0">
          <h2 className="break-words">
            <Link href={`/projects/${project.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
              {project.name}
            </Link>
          </h2>
          <p className="line-clamp-2 text-sm text-muted">{project.description || "No description yet."}</p>
        </div>
      </div>
      <div className="mt-auto space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted">
            {project.doneCount} of {project.taskCount} tasks done
          </span>
          <span className="font-bold tabular-nums">{percent}%</span>
        </div>
        <progress value={percent} max={100} aria-label={`Progress of ${project.name}`} className="progress" />
      </div>
      <AvatarStack names={project.memberNames} />
    </li>
  );
}
