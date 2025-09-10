import { Task } from "@/lib/types";
import { TaskCard } from "./task-card";
import { TaskCardSkeleton } from "./task-card-skeleton";
import { EmptyState } from "./empty-state";
import { ErrorState } from "./error-state";

interface TaskGridProps {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

export function TaskGrid({ tasks, loading, error }: TaskGridProps) {
  if (error) {
    return <ErrorState message={error} />;
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <TaskCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <TaskCard key={task.taskId} task={task} />
      ))}
    </div>
  );
}
