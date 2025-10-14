import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  title: string;
  description: string;
  progress: number;
  deadline: string;
  assignee?: string;
  priority: "high" | "medium" | "low";
  status: "on-track" | "at-risk" | "overdue";
}

export function TaskCard({
  title,
  description,
  progress,
  deadline,
  assignee,
  priority,
  status,
}: TaskCardProps) {
  const priorityColors = {
    high: "bg-destructive text-destructive-foreground",
    medium: "bg-warning text-warning-foreground",
    low: "bg-accent text-accent-foreground",
  };

  const statusColors = {
    "on-track": "text-accent",
    "at-risk": "text-warning",
    "overdue": "text-destructive",
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{title}</CardTitle>
          <Badge className={cn("text-xs", priorityColors[priority])}>
            {priority}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className={statusColors[status]}>
              {status === "on-track" ? "On Track" : status === "at-risk" ? "At Risk" : "Overdue"}
            </span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{deadline}</span>
          </div>
          {assignee && (
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{assignee}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
