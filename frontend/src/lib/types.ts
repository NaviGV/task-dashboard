export type Task = {
  taskId: string;
  taskName: string;
  description: string;
  
  projectId: string;
  projectName: string;

  assigneeId: string;
  assigneeName: string;

  status: string;
  priority: string;

  dueDate: string;
  creatorName: string;
  
  completionPercentage: number;
};