export function DashboardHeader() {
  return (
    <header className="w-full bg-surface border-b border-border">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Task Dashboard
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage and track your team's tasks efficiently
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
