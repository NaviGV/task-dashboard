import { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { FilterBar } from "@/components/filter-bar";
import { TaskGrid } from "@/components/task-grid";
import { Task } from "@/lib/types";

type ApiTask = {
  Task_ID: string;
  Task_Name: string;
  Description: string;
  Project_ID: string;
  Project_Name: string;
  Task_Owned_EmployeeId: string;
  Task_Owned_EmployeeName: string;
  Status: string;
  Priorty: string;
  Target_Close_Datetime: string;
  Created_EmployeeName: string;
  Completed_percentage: string;
};

{/* import backendUrl from emviornment */}
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

{/* There was a spelling mistake from backend data, for convienence ,showing the correct data in frontend */}
const statusDisplayNameMap: { [key: string]: string } = {
  Deativated: "Deactivated",
  Completed: "Completed",
  Active: "Active",
};


{/* showing only date in frontnd, removing the time*/}
const formatDate = (dateString: string) => {
  if (!dateString) return "N/A";
  try {
    const date = new Date(dateString.split(":")[0]);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch (error) {
    return "N/A";
  }
};

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async (filters: Record<string, string> = {}) => {
    setLoading(true);
    setError(null);
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_BASE_URL}/api/tasks?${queryParams}`);
      if (!response.ok) throw new Error("Failed to fetch data");

      const apiData: ApiTask[] = await response.json();
      const transformedTasks: Task[] = apiData.map((apiTask) => ({
        taskId: apiTask.Task_ID,
        taskName: apiTask.Task_Name,
        description: apiTask.Description,
        projectId: apiTask.Project_ID,
        projectName: apiTask.Project_Name,
        assigneeId: apiTask.Task_Owned_EmployeeId,
        assigneeName: apiTask.Task_Owned_EmployeeName,
        status: statusDisplayNameMap[apiTask.Status] || apiTask.Status,
        priority: apiTask.Priorty,
        dueDate: formatDate(apiTask.Target_Close_Datetime),
        creatorName: apiTask.Created_EmployeeName,
        completionPercentage: parseInt(apiTask.Completed_percentage, 10) || 0,
      }));
      setTasks(transformedTasks);
    } catch (err) {
      setError("Failed to load tasks. Please try again.");
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleFiltersChange = (uiFilters: {
    taskId: string;
    taskName: string;
    projectId: string;
    assigneeId: string;
  }) => {
    const apiFilters = {
      Task_ID: uiFilters.taskId,
      Task_Name: uiFilters.taskName,
      Project_ID: uiFilters.projectId,
      Task_Owned_EmployeeId: uiFilters.assigneeId,
    };
    const activeApiFilters = Object.fromEntries(
      Object.entries(apiFilters).filter(([_, value]) => value !== "")
    );
    fetchTasks(activeApiFilters);
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <DashboardHeader />
      <main className="container mx-auto px-6 py-8 space-y-8">
        <FilterBar onFiltersChange={handleFiltersChange} />
        <div className="animate-fade-in">
          <TaskGrid tasks={tasks} loading={loading} error={error} />
        </div>
      </main>
    </div>
  );
};

export default Index;
