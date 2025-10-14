import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface KPIScoreCardProps {
  title: string;
  score: number;
  maxScore: number;
  weight?: number;
  description?: string;
}

export function KPIScoreCard({
  title,
  score,
  maxScore,
  weight,
  description,
}: KPIScoreCardProps) {
  const percentage = (score / maxScore) * 100;
  
  const getScoreColor = () => {
    if (percentage >= 80) return "text-accent";
    if (percentage >= 60) return "text-warning";
    return "text-destructive";
  };

  const getProgressColor = () => {
    if (percentage >= 80) return "bg-accent";
    if (percentage >= 60) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          {weight && (
            <span className="text-xs text-muted-foreground">Weight: {weight}%</span>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className={cn("text-3xl font-bold", getScoreColor())}>
            {score.toFixed(1)}
          </span>
          <span className="text-sm text-muted-foreground">/ {maxScore}</span>
        </div>
        
        <div className="space-y-1">
          <Progress 
            value={percentage} 
            className="h-2"
          />
          <p className="text-xs text-muted-foreground text-right">
            {percentage.toFixed(1)}%
          </p>
        </div>

        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
