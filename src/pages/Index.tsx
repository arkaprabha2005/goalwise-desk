import { MetricCard } from "@/components/MetricCard";
import { KPIScoreCard } from "@/components/KPIScoreCard";
import { TaskCard } from "@/components/TaskCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, CheckCircle2, TrendingUp, Clock } from "lucide-react";

const Index = () => {
  const recentTasks = [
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
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's your productivity summary
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Overall Productivity"
          value="87.5%"
          icon={Target}
          description="Current month average"
          trend={{ value: 5.2, isPositive: true }}
          variant="success"
        />
        <MetricCard
          title="Tasks Completed"
          value="42"
          icon={CheckCircle2}
          description="This month"
          trend={{ value: 12, isPositive: true }}
          variant="default"
        />
        <MetricCard
          title="Active Goals"
          value="8"
          icon={TrendingUp}
          description="In progress"
          variant="warning"
        />
        <MetricCard
          title="Pending Reviews"
          value="3"
          icon={Clock}
          description="Awaiting approval"
          variant="danger"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Key Performance Indicators</h2>
          <div className="grid gap-4">
            <KPIScoreCard
              title="File Disposal Rate"
              score={8.5}
              maxScore={10}
              weight={30}
              description="Timeliness and accuracy of file processing"
            />
            <KPIScoreCard
              title="Project Timeliness"
              score={7.8}
              maxScore={10}
              weight={25}
              description="On-time delivery of project milestones"
            />
            <KPIScoreCard
              title="DPR Quality Score"
              score={9.2}
              maxScore={10}
              weight={20}
              description="Daily Progress Report completeness"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Tasks</h2>
          <div className="grid gap-4">
            {recentTasks.map((task, index) => (
              <TaskCard key={index} {...task} />
            ))}
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 md:grid-cols-3">
          <button className="rounded-lg border p-4 text-left transition-colors hover:bg-muted">
            <h3 className="font-semibold">Create New Task</h3>
            <p className="text-sm text-muted-foreground">Add a new task or goal</p>
          </button>
          <button className="rounded-lg border p-4 text-left transition-colors hover:bg-muted">
            <h3 className="font-semibold">Submit DPR</h3>
            <p className="text-sm text-muted-foreground">Daily progress report</p>
          </button>
          <button className="rounded-lg border p-4 text-left transition-colors hover:bg-muted">
            <h3 className="font-semibold">View Analytics</h3>
            <p className="text-sm text-muted-foreground">Check performance trends</p>
          </button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
