import emptyStateImage from "@/assets/empty-state.png";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        <img
          src={emptyStateImage}
          alt="No tasks found"
          className="w-64 h-48 mx-auto mb-8 opacity-75"
        />
        <h3 className="text-xl font-semibold text-foreground mb-3">
          No Tasks Found
        </h3>
        <p className="text-muted-foreground text-base leading-relaxed">
          Try adjusting your filters
        </p>
      </div>
    </div>
  );
}
