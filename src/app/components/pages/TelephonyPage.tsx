import { Phone, Users, TrendingUp, AlertCircle, Plus, Upload, UserPlus } from "lucide-react";
import { KPICard } from "../KPICard";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

const recentCampaigns = [
  { id: 1, name: "Payment Reminder Campaign", contacts: 1250, status: "Active", progress: 68, answered: 850, failed: 120 },
  { id: 2, name: "Customer Feedback Survey", contacts: 3400, status: "Completed", progress: 100, answered: 2890, failed: 180 },
  { id: 3, name: "Service Renewal Alerts", contacts: 890, status: "Active", progress: 45, answered: 400, failed: 30 },
  { id: 4, name: "Overdue Collections", contacts: 560, status: "Paused", progress: 20, answered: 112, failed: 8 },
  { id: 5, name: "Welcome Onboarding Calls", contacts: 2100, status: "Active", progress: 82, answered: 1722, failed: 98 },
];

export function TelephonyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Telephony Overview</h1>
        <p className="text-sm text-gray-500 mt-1">Manage mass calling campaigns and monitor call activity</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Active Calls"
          value="247"
          icon={<Phone className="h-4 w-4" />}
        />
        <KPICard
          title="Calls Today"
          value="8,432"
          change="+12.5%"
          trend="up"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <KPICard
          title="Answer Rate"
          value="84.2%"
          change="+2.1%"
          trend="up"
          icon={<Users className="h-4 w-4" />}
        />
        <KPICard
          title="Failed Calls"
          value="1,342"
          change="-8.3%"
          trend="down"
          icon={<AlertCircle className="h-4 w-4" />}
        />
      </div>

      <div className="flex gap-3">
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Mass Call
        </Button>
        <Button variant="outline" className="gap-2">
          <Upload className="h-4 w-4" />
          Upload Contacts
        </Button>
        <Button variant="outline" className="gap-2">
          <UserPlus className="h-4 w-4" />
          Assign Agents
        </Button>
      </div>

      <div className="rounded-lg border bg-white">
        <div className="border-b p-4">
          <h2 className="font-semibold">Recent Campaigns</h2>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign Name</TableHead>
              <TableHead>Contacts</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Answered</TableHead>
              <TableHead>Failed</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentCampaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell className="font-medium">{campaign.name}</TableCell>
                <TableCell>{campaign.contacts.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge 
                    variant={
                      campaign.status === "Active" ? "default" :
                      campaign.status === "Completed" ? "secondary" :
                      "outline"
                    }
                  >
                    {campaign.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 rounded-full bg-gray-200">
                      <div 
                        className="h-2 rounded-full bg-blue-600" 
                        style={{ width: `${campaign.progress}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-500">{campaign.progress}%</span>
                  </div>
                </TableCell>
                <TableCell>{campaign.answered.toLocaleString()}</TableCell>
                <TableCell>{campaign.failed.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
