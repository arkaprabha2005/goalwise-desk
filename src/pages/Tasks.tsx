import { TaskCard } from "@/components/TaskCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Tasks = () => {
  const tasks = [
    {
      title: "File Disposal Review - Q4 2024",
      description: "Review and process pending files for final disposal approval",
      progress: 75,
      deadline: "Dec 30, 2024",
      assignee: "Rajesh Kumar",
      priority: "high" as const,
      status: "on-track" as const,
    },
    {
      title: "Project Timeline Submission",
      description: "Submit quarterly project timeline and milestones to division head",
      progress: 45,
      deadline: "Dec 15, 2024",
      assignee: "Priya Singh",
      priority: "medium" as const,
      status: "at-risk" as const,
    },
    {
      title: "DPR Quality Assessment",
      description: "Complete quality check for Daily Progress Reports submitted this week",
      progress: 90,
      deadline: "Dec 10, 2024",
      priority: "low" as const,
      status: "on-track" as const,
    },
    {
      title: "Budget Allocation Review",
      description: "Review and approve budget allocations for next quarter initiatives",
      progress: 30,
      deadline: "Dec 8, 2024",
      assignee: "Amit Verma",
      priority: "high" as const,
      status: "overdue" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks & Goals</h1>
          <p className="text-muted-foreground">
            Manage and track your tasks and organizational goals
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Task
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task, index) => (
          <TaskCard key={index} {...task} />
        ))}
      </div>
    </div>
  );
};

export default Tasks;
