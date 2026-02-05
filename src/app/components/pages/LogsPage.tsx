import { Download, Filter } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Input } from "../ui/input";

const callLogs = [
  { 
    id: 1, 
    timestamp: "2026-02-05 14:32:45", 
    from: "+1 (415) 555-0123", 
    to: "+1 (555) 123-4567",
    agent: "Sarah Johnson",
    campaign: "Payment Reminder Campaign",
    duration: "4m 32s",
    status: "Answered",
    cost: "$0.045"
  },
  { 
    id: 2, 
    timestamp: "2026-02-05 14:28:12", 
    from: "+1 (800) 555-0198", 
    to: "+1 (555) 987-6543",
    agent: "Michael Chen",
    campaign: "Service Renewal Alerts",
    duration: "2m 18s",
    status: "Answered",
    cost: "$0.023"
  },
  { 
    id: 3, 
    timestamp: "2026-02-05 14:25:08", 
    from: "+1 (415) 555-0123", 
    to: "+1 (555) 456-7890",
    agent: "David Thompson",
    campaign: "Payment Reminder Campaign",
    duration: "0m 0s",
    status: "No Answer",
    cost: "$0.000"
  },
  { 
    id: 4, 
    timestamp: "2026-02-05 14:22:34", 
    from: "+1 (888) 555-0147", 
    to: "+1 (555) 234-5678",
    agent: "Jessica Williams",
    campaign: "Welcome Onboarding Calls",
    duration: "6m 45s",
    status: "Answered",
    cost: "$0.068"
  },
  { 
    id: 5, 
    timestamp: "2026-02-05 14:18:56", 
    from: "+1 (415) 555-0123", 
    to: "+1 (555) 345-6789",
    agent: "Sarah Johnson",
    campaign: "Customer Feedback Survey",
    duration: "0m 15s",
    status: "Failed",
    cost: "$0.003"
  },
];

const messageLogs = [
  { 
    id: 1, 
    timestamp: "2026-02-05 14:45:23", 
    type: "SMS",
    to: "+1 (555) 123-4567",
    campaign: "Appointment Reminders",
    status: "Delivered",
    cost: "$0.0075"
  },
  { 
    id: 2, 
    timestamp: "2026-02-05 14:43:12", 
    type: "WhatsApp",
    to: "+1 (555) 987-6543",
    campaign: "Flash Sale Notification",
    status: "Delivered",
    cost: "$0.005"
  },
  { 
    id: 3, 
    timestamp: "2026-02-05 14:41:08", 
    type: "SMS",
    to: "+1 (555) 456-7890",
    campaign: "OTP Verification Batch",
    status: "Delivered",
    cost: "$0.0075"
  },
  { 
    id: 4, 
    timestamp: "2026-02-05 14:38:45", 
    type: "WhatsApp",
    to: "+1 (555) 234-5678",
    campaign: "Order Status Update",
    status: "Failed",
    cost: "$0.000"
  },
  { 
    id: 5, 
    timestamp: "2026-02-05 14:35:32", 
    type: "SMS",
    to: "+1 (555) 345-6789",
    campaign: "Promotional Offer",
    status: "Delivered",
    cost: "$0.0075"
  },
];

export function LogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Logs & Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">View detailed logs and export data</p>
      </div>

      <Tabs defaultValue="calls" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calls">Call Logs</TabsTrigger>
          <TabsTrigger value="messages">Message Logs</TabsTrigger>
        </TabsList>

        <div className="flex gap-3 items-center">
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="week">Last 7 days</SelectItem>
              <SelectItem value="month">Last 30 days</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Agent" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Agents</SelectItem>
              <SelectItem value="sarah">Sarah Johnson</SelectItem>
              <SelectItem value="michael">Michael Chen</SelectItem>
              <SelectItem value="david">David Thompson</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Campaign" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Campaigns</SelectItem>
              <SelectItem value="payment">Payment Reminders</SelectItem>
              <SelectItem value="onboarding">Welcome Onboarding</SelectItem>
              <SelectItem value="feedback">Customer Feedback</SelectItem>
            </SelectContent>
          </Select>

          <Input placeholder="Search..." className="w-[200px]" />

          <Button variant="outline" className="ml-auto gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>

        <TabsContent value="calls">
          <div className="rounded-lg border bg-white">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Agent</TableHead>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {callLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-sm text-gray-600">{log.timestamp}</TableCell>
                    <TableCell className="font-mono text-sm">{log.from}</TableCell>
                    <TableCell className="font-mono text-sm">{log.to}</TableCell>
                    <TableCell className="text-sm">{log.agent}</TableCell>
                    <TableCell className="text-sm text-gray-600">{log.campaign}</TableCell>
                    <TableCell className="font-medium">{log.duration}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          log.status === "Answered" ? "default" :
                          log.status === "No Answer" ? "outline" :
                          "destructive"
                        }
                      >
                        {log.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">{log.cost}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="messages">
          <div className="rounded-lg border bg-white">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {messageLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-sm text-gray-600">{log.timestamp}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={log.type === "WhatsApp" ? "border-green-300 text-green-700" : ""}>
                        {log.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{log.to}</TableCell>
                    <TableCell className="text-sm text-gray-600">{log.campaign}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={log.status === "Delivered" ? "default" : "destructive"}
                      >
                        {log.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">{log.cost}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
