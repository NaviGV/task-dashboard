export function TaskCardSkeleton() {
  return (
    <div className="task-card bg-surface border border-border rounded-lg p-6 shadow-card animate-pulse">
      <div className="task-card-content">
        <div className="flex items-start justify-between mb-3">
          <div className="skeleton h-6 w-3/4 rounded"></div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="skeleton h-4 w-4 rounded"></div>
          <div className="skeleton h-5 w-20 rounded-full"></div>
        </div>

        <div className="space-y-2 mb-4 flex-grow">
          <div className="skeleton h-4 w-full rounded"></div>
          <div className="skeleton h-4 w-5/6 rounded"></div>
          <div className="skeleton h-4 w-4/6 rounded"></div>
        </div>
      </div>

      <div className="task-card-footer">
        <div className="flex items-center gap-2">
          <div className="skeleton h-4 w-4 rounded"></div>
          <div className="skeleton h-4 w-32 rounded"></div>
        </div>
      </div>
    </div>
  );
}
