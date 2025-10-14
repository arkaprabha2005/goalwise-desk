import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";

const Leaderboard = () => {
  const topPerformers = [
    { rank: 1, name: "Rajesh Kumar", department: "Finance", score: 95, tasks: 48, badge: "Gold" },
    { rank: 2, name: "Priya Singh", department: "Operations", score: 92, tasks: 45, badge: "Silver" },
    { rank: 3, name: "Amit Verma", department: "HR", score: 89, tasks: 42, badge: "Bronze" },
    { rank: 4, name: "Sunita Sharma", department: "IT", score: 87, tasks: 40, badge: "Achiever" },
    { rank: 5, name: "Vikram Patel", department: "Planning", score: 85, tasks: 38, badge: "Achiever" },
    { rank: 6, name: "Neha Gupta", department: "Finance", score: 83, tasks: 36, badge: "Rising Star" },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-warning" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-muted-foreground" />;
    if (rank === 3) return <Award className="h-5 w-5 text-accent" />;
    return null;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground">
          Top performers based on productivity scores and task completion
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Performers - December 2024</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topPerformers.map((performer) => (
              <div
                key={performer.rank}
                className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center">
                    {getRankIcon(performer.rank) || (
                      <span className="text-lg font-bold text-muted-foreground">
                        {performer.rank}
                      </span>
                    )}
                  </div>
                  <Avatar>
                    <AvatarFallback>{performer.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{performer.name}</p>
                    <p className="text-sm text-muted-foreground">{performer.department}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Score</p>
                    <p className="text-lg font-bold">{performer.score}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Tasks</p>
                    <p className="text-lg font-bold">{performer.tasks}</p>
                  </div>
                  <Badge variant="outline" className="min-w-24 justify-center">
                    {performer.badge}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Leaderboard;
