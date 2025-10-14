import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MetricCard } from "@/components/MetricCard";
import { Plus, AlertCircle, CheckCircle, Clock, TrendingUp, Users } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const ManagerDashboard = () => {
  const teamMembers = [
    { id: 1, name: "Rajesh Kumar", score: 92, tasks: 15, completed: 12, pending: 3, status: "on-track" },
    { id: 2, name: "Amit Verma", score: 85, tasks: 12, completed: 10, pending: 2, status: "on-track" },
    { id: 3, name: "Neha Gupta", score: 78, tasks: 14, completed: 9, pending: 5, status: "at-risk" },
    { id: 4, name: "Vikram Patel", score: 88, tasks: 10, completed: 9, pending: 1, status: "on-track" },
  ];

  const pendingApprovals = [
    { id: 1, employee: "Rajesh Kumar", task: "Q4 Budget Review", submitted: "2 hours ago", type: "DPR" },
    { id: 2, employee: "Neha Gupta", task: "Project Milestone 3", submitted: "5 hours ago", type: "Task" },
    { id: 3, employee: "Vikram Patel", task: "Weekly Progress Report", submitted: "1 day ago", type: "DPR" },
  ];

  const teamPerformance = [
    { name: "Week 1", avgScore: 82, tasksCompleted: 35 },
    { name: "Week 2", avgScore: 85, tasksCompleted: 38 },
    { name: "Week 3", avgScore: 87, tasksCompleted: 42 },
    { name: "Week 4", avgScore: 89, tasksCompleted: 45 },
  ];

  const aiInsights = [
    {
      type: "warning",
      message: "Neha Gupta has 3 tasks approaching deadline. Consider redistributing workload.",
      priority: "high",
    },
    {
      type: "success",
      message: "Team productivity increased 12% this week. Rajesh Kumar leading with 95% task completion.",
      priority: "medium",
    },
    {
      type: "info",
      message: "Budget Review tasks taking 20% longer than average. Schedule training session recommended.",
      priority: "medium",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Manager Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor team performance and assign tasks
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Team Members"
          value="12"
          icon={Users}
          description="Active employees"
          variant="default"
        />
        <MetricCard
          title="Avg Team Score"
          value="85.8%"
          icon={TrendingUp}
          trend={{ value: 4.2, isPositive: true }}
          variant="success"
        />
        <MetricCard
          title="Pending Approvals"
          value="8"
          icon={Clock}
          description="Awaiting review"
          variant="warning"
        />
        <MetricCard
          title="At-Risk Tasks"
          value="5"
          icon={AlertCircle}
          description="Need attention"
          variant="danger"
        />
      </div>

      <Tabs defaultValue="team" className="space-y-4">
        <TabsList>
          <TabsTrigger value="team">Team Overview</TabsTrigger>
          <TabsTrigger value="assign">Assign Tasks</TabsTrigger>
          <TabsTrigger value="approvals">Pending Approvals</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="team" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Team Performance Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={teamPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgScore" fill="hsl(var(--primary))" name="Avg Score" />
                    <Bar dataKey="tasksCompleted" fill="hsl(var(--accent))" name="Tasks" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>Individual performance tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {member.completed}/{member.tasks} tasks completed
                          </p>
                        </div>
                        <Badge variant={member.status === "on-track" ? "default" : "destructive"}>
                          {member.status === "on-track" ? "On Track" : "At Risk"}
                        </Badge>
                      </div>
                      <Progress value={(member.completed / member.tasks) * 100} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Team Leaderboard</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Total Tasks</TableHead>
                    <TableHead>Completed</TableHead>
                    <TableHead>Pending</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">{member.name}</TableCell>
                      <TableCell className="font-bold">{member.score}</TableCell>
                      <TableCell>{member.tasks}</TableCell>
                      <TableCell>
                        <span className="flex items-center gap-1 text-accent">
                          <CheckCircle className="h-3 w-3" />
                          {member.completed}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center gap-1 text-warning">
                          <Clock className="h-3 w-3" />
                          {member.pending}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={member.status === "on-track" ? "default" : "destructive"}>
                          {member.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assign" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Task Assignment</CardTitle>
                  <CardDescription>Create and assign tasks to team members</CardDescription>
                </div>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  New Task
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Use the "New Task" button to create tasks with measurable parameters, deadlines, and assign them to team members.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approvals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Approvals</CardTitle>
              <CardDescription>Review and approve employee submissions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Task/Report</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingApprovals.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.employee}</TableCell>
                      <TableCell>{item.task}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{item.submitted}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="default">Approve</Button>
                          <Button size="sm" variant="outline">Review</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI-Driven Insights</CardTitle>
              <CardDescription>Automated analysis of team performance and bottlenecks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiInsights.map((insight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg border p-4"
                  >
                    <div className="mt-0.5">
                      {insight.type === "warning" && <AlertCircle className="h-5 w-5 text-warning" />}
                      {insight.type === "success" && <CheckCircle className="h-5 w-5 text-accent" />}
                      {insight.type === "info" && <TrendingUp className="h-5 w-5 text-primary" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{insight.message}</p>
                      <Badge variant="outline" className="mt-2 text-xs">
                        Priority: {insight.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ManagerDashboard;
