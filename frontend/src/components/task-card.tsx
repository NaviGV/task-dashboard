import {
  User,
  ChevronUp,
  ChevronDown,
  Equal,
  AlertTriangle,
  Calendar,
  UserPlus,
} from "lucide-react";
import { Task } from "@/lib/types";

interface TaskCardProps {
  task: Task;
}

const statusColors: { [key: string]: string } = {
  Completed: "bg-green-500",
  Active: "bg-blue-500",
  "In-Progress": "bg-blue-500",
  Deactivated: "bg-red-500",
  Deativated: "bg-red-500",
};

const PriorityIcon = ({ priority }: { priority: string }) => {
  switch (priority.toLowerCase()) {
    case "critical":
      return (
        <AlertTriangle className="w-5 h-5 inline-block align-middle text-red-500" />
      );
    case "high":
      return (
        <ChevronUp className="w-5 h-5 inline-block align-middle text-yellow-500" />
      );
    case "medium":
      return (
        <Equal className="w-5 h-5 inline-block align-middle text-yellow-500" />
      );
    case "low":
      return (
        <ChevronDown className="w-5 h-5 inline-block align-middle text-yellow-500" />
      );
    default:
      return (
        <Equal className="w-5 h-5 inline-block align-middle text-gray-400" />
      );
  }
};

export function TaskCard({ task }: TaskCardProps) {

  {/* show color based on status */}
  const statusColor = statusColors[task.status] || "bg-gray-400";
  
  {/* show percentage of completion with only these property */}
  const statusesToShowPercentage = new Set([
    "Active",
    "Deactivated",
  ]);

  return (
    <div className="task-card bg-surface border border-border rounded-lg p-6 shadow-card transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1.5 hover:scale-[1.02] animate-slide-up flex flex-col h-full text-left">
      {/* HEADER */}
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-semibold text-foreground leading-tight pr-2">
          {task.taskName}
        </h3>
        <span className="text-xs text-muted-foreground font-mono flex-shrink-0">
          #{task.taskId}
        </span>
      </div>

      {/* DESCRIPTION */}
      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow break-words">
        {task.description}
      </p>

      {/* METADATA SECTION */}
      <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm border-t border-border pt-4">
        <span className="text-muted-foreground">Project:</span>
        <span className="font-semibold text-foreground text-right">
          {task.projectName} (#{task.projectId})
        </span>

        <span className="text-muted-foreground">Assignee:</span>
        <span className="font-semibold text-foreground text-right">
          <User className="w-4 h-4 inline-block align-middle mr-2" />
          {task.assigneeName} ({task.assigneeId})
        </span>

        <span className="text-muted-foreground">Created by:</span>
        <span className="font-semibold text-foreground text-right">
          <UserPlus className="w-4 h-4 inline-block align-middle mr-2" />
          {task.creatorName}
        </span>

        <span className="text-muted-foreground">Status:</span>
        <span className="font-semibold text-foreground text-right">
          <span
            className={`w-2 h-2 rounded-full inline-block align-middle mr-2 ${statusColor}`}
          ></span>
          {task.status}
          {statusesToShowPercentage.has(task.status) && (
            <span className="ml-1 text-muted-foreground">
              ({task.completionPercentage}% completed)
            </span>
          )}
        </span>

        <span className="text-muted-foreground">Priority:</span>
        <span className="font-semibold text-foreground text-right">
          <PriorityIcon priority={task.priority} />
          <span className="inline-block align-middle ml-1">
            {task.priority}
          </span>
        </span>

        <span className="text-muted-foreground">Due Date:</span>
        <span className="font-semibold text-foreground text-right">
          <Calendar className="w-4 h-4 inline-block align-middle mr-2" />
          {task.dueDate}
        </span>
      </div>
    </div>
  );
}
