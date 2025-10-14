import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Download, Settings2, Users, Target, TrendingUp } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";

const AdminDashboard = () => {
  const kpis = [
    { id: 1, name: "File Disposal Rate", weight: 30, type: "Quantitative", status: "active" },
    { id: 2, name: "Project Timeliness", weight: 25, type: "Quantitative", status: "active" },
    { id: 3, name: "DPR Quality Score", weight: 20, type: "Qualitative", status: "active" },
    { id: 4, name: "Team Collaboration", weight: 15, type: "Qualitative", status: "active" },
    { id: 5, name: "Innovation Score", weight: 10, type: "Qualitative", status: "draft" },
  ];

  const users = [
    { id: 1, name: "Rajesh Kumar", role: "Employee", department: "Finance", status: "active" },
    { id: 2, name: "Priya Singh", role: "Manager", department: "Operations", status: "active" },
    { id: 3, name: "Amit Verma", role: "Employee", department: "HR", status: "active" },
    { id: 4, name: "Sunita Sharma", role: "Manager", department: "IT", status: "active" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          System administration and organization-wide management
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Users"
          value="247"
          icon={Users}
          trend={{ value: 8, isPositive: true }}
          variant="default"
        />
        <MetricCard
          title="Active KPIs"
          value="12"
          icon={Target}
          description="Across all departments"
          variant="success"
        />
        <MetricCard
          title="Avg. Productivity"
          value="84.2%"
          icon={TrendingUp}
          trend={{ value: 3.5, isPositive: true }}
          variant="success"
        />
        <MetricCard
          title="Low Performers"
          value="15"
          icon={Settings2}
          description="Need attention"
          variant="warning"
        />
      </div>

      <Tabs defaultValue="kpis" className="space-y-4">
        <TabsList>
          <TabsTrigger value="kpis">KPI Management</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="scoring">Scoring Models</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="kpis" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Key Performance Indicators</CardTitle>
                  <CardDescription>Define and manage organization-wide KPIs</CardDescription>
                </div>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add KPI
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>KPI Name</TableHead>
                    <TableHead>Weight (%)</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {kpis.map((kpi) => (
                    <TableRow key={kpi.id}>
                      <TableCell className="font-medium">{kpi.name}</TableCell>
                      <TableCell>{kpi.weight}%</TableCell>
                      <TableCell>
                        <Badge variant={kpi.type === "Quantitative" ? "default" : "secondary"}>
                          {kpi.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={kpi.status === "active" ? "default" : "outline"}>
                          {kpi.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage users, roles, and departments</CardDescription>
                </div>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{user.role}</Badge>
                      </TableCell>
                      <TableCell>{user.department}</TableCell>
                      <TableCell>
                        <Badge variant="default">{user.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scoring" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scoring Model Configuration</CardTitle>
              <CardDescription>Define weighted scoring for quantitative and qualitative metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Quantitative Weight (%)</Label>
                  <Input type="number" defaultValue="70" />
                  <p className="text-xs text-muted-foreground">
                    Measurable metrics like task completion, file processing
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Qualitative Weight (%)</Label>
                  <Input type="number" defaultValue="30" />
                  <p className="text-xs text-muted-foreground">
                    Supervisor feedback, quality assessments
                  </p>
                </div>
              </div>
              <Button>Save Scoring Model</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Reports</CardTitle>
              <CardDescription>Generate and export organization-wide analytics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Download className="h-5 w-5" />
                  <span>Monthly Performance Report</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Download className="h-5 w-5" />
                  <span>Department Comparison</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Download className="h-5 w-5" />
                  <span>Low Performer Analysis</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Download className="h-5 w-5" />
                  <span>Goal Completion Summary</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;
