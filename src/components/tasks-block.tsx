import { CircleCheck, CircleDashed, CircleDot } from "lucide-react";
import { useCallback, useState } from "react";
import { Card } from "./card";
import { Skeleton } from "./skeleton";

type Status = "todo" | "doing" | "done";

const statusStyles = {
  todo: { icon: CircleDashed, className: "text-fg-muted", label: "To do" },
  doing: { icon: CircleDot, className: "text-warning", label: "In progress" },
  done: { icon: CircleCheck, className: "text-success", label: "Done" },
};

const nextStatus: Record<Status, Status> = {
  todo: "doing",
  doing: "done",
  done: "todo",
};

const tasks: { id: string; initial: Status; width: string }[] = [
  { id: "a", initial: "done", width: "w-3/4" },
  { id: "b", initial: "doing", width: "w-1/2" },
  { id: "c", initial: "todo", width: "w-2/3" },
  { id: "d", initial: "todo", width: "w-2/5" },
];

function TaskRow({ initial, width }: { initial: Status; width: string }) {
  const [status, setStatus] = useState(initial);
  const cycle = useCallback(() => setStatus((s) => nextStatus[s]), []);
  const { icon: Icon, className, label } = statusStyles[status];

  return (
    <li className="flex items-center gap-3">
      <button
        aria-label={`Status: ${label}`}
        className={`shrink-0 transition-colors ${className}`}
        onClick={cycle}
        title={label}
        type="button"
      >
        <Icon className="size-5" />
      </button>
      <div className="flex-1">
        <Skeleton
          className={`${width} ${status === "done" ? "opacity-50" : ""}`}
        />
      </div>
      <span className="rounded-pill bg-fill size-6 shrink-0" />
    </li>
  );
}

export function TasksBlock() {
  return (
    <Card>
      <ul className="space-y-5">
        {tasks.map((task) => (
          <TaskRow initial={task.initial} key={task.id} width={task.width} />
        ))}
      </ul>
    </Card>
  );
}
