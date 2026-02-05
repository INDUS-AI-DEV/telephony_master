import { Activity, Users, MessageCircle, Send } from "lucide-react";
import { KPICard } from "../KPICard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const callData = [
  { name: "Mon", calls: 4200 },
  { name: "Tue", calls: 3800 },
  { name: "Wed", calls: 5100 },
  { name: "Thu", calls: 4600 },
  { name: "Fri", calls: 5400 },
  { name: "Sat", calls: 2100 },
  { name: "Sun", calls: 1800 },
];

const messageData = [
  { name: "Mon", sms: 12000, whatsapp: 8500 },
  { name: "Tue", sms: 11500, whatsapp: 9200 },
  { name: "Wed", sms: 13200, whatsapp: 10100 },
  { name: "Thu", sms: 12800, whatsapp: 9800 },
  { name: "Fri", sms: 14100, whatsapp: 11200 },
  { name: "Sat", sms: 8500, whatsapp: 7300 },
  { name: "Sun", sms: 7200, whatsapp: 6800 },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Overview of your communication operations
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Calls Today"
          value="8,432"
          change="+12.5%"
          trend="up"
          icon={<Activity className="h-4 w-4" />}
        />
        <KPICard
          title="Messages Sent"
          value="24,891"
          change="+18.2%"
          trend="up"
          icon={<MessageCircle className="h-4 w-4" />}
        />
        <KPICard
          title="Active Agents"
          value="47"
          icon={<Users className="h-4 w-4" />}
        />
        <KPICard
          title="Campaigns Running"
          value="12"
          icon={<Send className="h-4 w-4" />}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Call Volume</CardTitle>
            <CardDescription>Daily call activity for the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={callData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="calls" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Messaging Activity</CardTitle>
            <CardDescription>SMS and WhatsApp message trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={messageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sms" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                <Line type="monotone" dataKey="whatsapp" stroke="hsl(var(--chart-2))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Telephony API</span>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm font-medium">Operational</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">WhatsApp API</span>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm font-medium">Operational</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">SMS Gateway</span>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm font-medium">Operational</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Avg Call Duration</span>
              <span className="text-sm font-medium">4m 32s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Message Success Rate</span>
              <span className="text-sm font-medium">96.8%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Agent Utilization</span>
              <span className="text-sm font-medium">78%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Today's Costs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Calls</span>
              <span className="text-sm font-medium">$842.40</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">SMS</span>
              <span className="text-sm font-medium">$186.72</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">WhatsApp</span>
              <span className="text-sm font-medium">$127.35</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
