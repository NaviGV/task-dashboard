import { Search, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

interface FilterBarProps {
  onFiltersChange: (filters: {
    taskId: string;
    taskName: string;
    projectId: string;
    assigneeId: string;
  }) => void;
}

const initialFilters = {
  taskId: "",
  taskName: "",
  projectId: "",
  assigneeId: "",
};

export function FilterBar({ onFiltersChange }: FilterBarProps) {
  const [filters, setFilters] = useState(initialFilters);

  const handleInputChange = (field: keyof typeof filters, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
  };

  const handleSearch = () => {
    onFiltersChange(filters);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    onFiltersChange(initialFilters);
  };

  const filterFields = [
    { id: "taskId", 
      label: "Task ID",
      placeholder: "Enter task ID" },
    { id: "taskName", 
      label: "Task Name", 
      placeholder: "Enter task name" },
    { id: "projectId", 
      label: "Project ID", 
      placeholder: "Enter project ID" },
    {
      id: "assigneeId",
      label: "Assignee ID",
      placeholder: "Enter assignee ID",
    },
  ];

  return (
    <div className="w-full bg-surface border border-border rounded-lg shadow-card p-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto_auto] gap-4 items-end">
        {filterFields.map((field) => (
          <div key={field.id} className="space-y-2">
            <label
              htmlFor={field.id}
              className="text-sm font-medium text-foreground"
            >
              {field.label}
            </label>
            <Input
              id={field.id}
              placeholder={field.placeholder}
              value={filters[field.id as keyof typeof filters]}
              onChange={(e) =>
                handleInputChange(
                  field.id as keyof typeof filters,
                  e.target.value
                )
              }
            />
          </div>
        ))}

        {/* Search button */}
        <Button
          onClick={handleSearch}
          variant="black"
          className="w-full lg:w-auto"
        >
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>

        {/* Reset button */}
        <Button
          onClick={handleReset}
          variant="black"
          className="w-full lg:w-auto"
        >
          <X className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  );
}
