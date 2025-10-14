import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, Lightbulb, TrendingDown, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Message {
  role: "user" | "assistant";
  content: string;
  type?: "insight" | "prediction" | "suggestion";
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm your AI productivity assistant. I can help analyze your performance trends, predict task urgency, and suggest improvements. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");

  const suggestions = [
    { icon: TrendingDown, text: "Analyze my weekly trends", type: "insight" },
    { icon: AlertTriangle, text: "Show task risk levels", type: "prediction" },
    { icon: Lightbulb, text: "Suggest improvements", type: "suggestion" },
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: input }]);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        {
          content: "Based on your recent activity, your file disposal rate has improved by 15% this week. Keep up the excellent work! However, I notice 2 tasks approaching their deadlines - would you like me to prioritize them?",
          type: "insight" as const,
        },
        {
          content: "I've analyzed your current tasks. 3 are marked as high-risk (red) due to approaching deadlines. I recommend focusing on 'Budget Allocation Review' first as it has the highest impact on your KPI score.",
          type: "prediction" as const,
        },
        {
          content: "To improve your DPR quality score, try adding more quantitative metrics in your daily reports. Teams that include specific numbers see 25% higher quality ratings.",
          type: "suggestion" as const,
        },
      ];
      const response = responses[Math.floor(Math.random() * responses.length)];
      setMessages((prev) => [...prev, { role: "assistant", ...response }]);
    }, 1000);

    setInput("");
  };

  return (
    <Card className="flex h-[500px] flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          AI Productivity Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 p-4">
        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-4">
            {messages.map((message, i) => (
              <div
                key={i}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {message.type && (
                    <Badge variant="outline" className="mb-2 text-xs">
                      {message.type === "insight" && "📊 Insight"}
                      {message.type === "prediction" && "🎯 Prediction"}
                      {message.type === "suggestion" && "💡 Suggestion"}
                    </Badge>
                  )}
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, i) => (
            <Button
              key={i}
              variant="outline"
              size="sm"
              className="gap-2 text-xs"
              onClick={() => {
                setInput(suggestion.text);
                handleSend();
              }}
            >
              <suggestion.icon className="h-3 w-3" />
              {suggestion.text}
            </Button>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Ask about your productivity..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <Button onClick={handleSend} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
