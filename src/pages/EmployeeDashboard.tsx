import { KPIScoreCard } from "@/components/KPIScoreCard";
import { TaskCard } from "@/components/TaskCard";
import { AIAssistant } from "@/components/AIAssistant";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Award, Star, Flame } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const EmployeeDashboard = () => {
  const myTasks = [
    {
      title: "File Disposal Review - Q4 2024",
      description: "Review and process pending files for final disposal approval",
      progress: 75,
      deadline: "Dec 30, 2024",
      priority: "high" as const,
      status: "on-track" as const,
    },
    {
      title: "Project Timeline Submission",
      description: "Submit quarterly project timeline and milestones to division head",
      progress: 45,
      deadline: "Dec 15, 2024",
      priority: "medium" as const,
      status: "at-risk" as const,
    },
  ];

  const performanceTrend = [
    { month: "Jul", score: 75 },
    { month: "Aug", score: 78 },
    { month: "Sep", score: 82 },
    { month: "Oct", score: 85 },
    { month: "Nov", score: 88 },
    { month: "Dec", score: 87 },
  ];

  const badges = [
    { name: "Early Bird", icon: Star, description: "5 tasks completed ahead of schedule", earned: true },
    { name: "Streak Master", icon: Flame, description: "10-day completion streak", earned: true },
    { name: "Team Player", icon: Award, description: "Helped 3 colleagues this month", earned: true },
    { name: "Excellence", icon: Trophy, description: "90+ score for 3 months", earned: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Dashboard</h1>
        <p className="text-muted-foreground">
          Track your personal productivity and performance
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Overall Productivity Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-accent">87</span>
                  <span className="text-2xl text-muted-foreground">/ 100</span>
                </div>
                <Progress value={87} className="h-3" />
                <p className="text-sm text-muted-foreground">
                  You're performing <span className="font-semibold text-accent">12% above</span> your department average
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <KPIScoreCard
              title="File Disposal Rate"
              score={8.5}
              maxScore={10}
              weight={30}
            />
            <KPIScoreCard
              title="Project Timeliness"
              score={7.8}
              maxScore={10}
              weight={25}
            />
            <KPIScoreCard
              title="DPR Quality"
              score={9.2}
              maxScore={10}
              weight={20}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={performanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="hsl(var(--accent))" 
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--accent))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div>
            <h2 className="mb-4 text-xl font-semibold">My Active Tasks</h2>
            <div className="grid gap-4">
              {myTasks.map((task, index) => (
                <TaskCard key={index} {...task} />
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-warning" />
                Achievements & Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {badges.map((badge, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 rounded-lg border p-3 ${
                      badge.earned ? "bg-accent/5" : "opacity-50"
                    }`}
                  >
                    <badge.icon className={`h-8 w-8 ${badge.earned ? "text-warning" : "text-muted-foreground"}`} />
                    <div>
                      <p className="font-semibold">{badge.name}</p>
                      <p className="text-xs text-muted-foreground">{badge.description}</p>
                      {badge.earned && (
                        <Badge variant="outline" className="mt-1 text-xs">
                          Earned
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <AIAssistant />
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
