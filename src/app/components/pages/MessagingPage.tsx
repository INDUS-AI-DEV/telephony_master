import { MessageSquare, Plus, Send, CheckCircle2, XCircle, Clock } from "lucide-react";
import { KPICard } from "../KPICard";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

const smsCampaigns = [
  { 
    id: 1, 
    name: "Appointment Reminders", 
    contacts: 4200, 
    sent: 4200,
    delivered: 4150, 
    failed: 50,
    status: "Completed",
    senderId: "COMPANY",
    scheduled: "2026-02-05 09:00"
  },
  { 
    id: 2, 
    name: "OTP Verification Batch", 
    contacts: 12500, 
    sent: 8400,
    delivered: 8320, 
    failed: 80,
    status: "Active",
    senderId: "VERIFY",
    scheduled: null
  },
  { 
    id: 3, 
    name: "Promotional Offer", 
    contacts: 8900, 
    sent: 8900,
    delivered: 8745, 
    failed: 155,
    status: "Completed",
    senderId: "PROMO",
    scheduled: "2026-02-04 14:30"
  },
  { 
    id: 4, 
    name: "Service Downtime Alert", 
    contacts: 2100, 
    sent: 0,
    delivered: 0, 
    failed: 0,
    status: "Scheduled",
    senderId: "ALERT",
    scheduled: "2026-02-06 08:00"
  },
];

export function MessagingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">SMS Messaging</h1>
        <p className="text-sm text-gray-500 mt-1">Manage SMS campaigns and delivery</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="SMS Sent Today"
          value="18,234"
          change="+15.7%"
          trend="up"
          icon={<Send className="h-4 w-4" />}
        />
        <KPICard
          title="Delivered"
          value="17,815"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <KPICard
          title="Failed"
          value="285"
          icon={<XCircle className="h-4 w-4" />}
        />
        <KPICard
          title="Pending"
          value="134"
          icon={<Clock className="h-4 w-4" />}
        />
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">SMS Campaigns</h2>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create SMS Campaign
        </Button>
      </div>

      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign Name</TableHead>
              <TableHead>Sender ID</TableHead>
              <TableHead>Total Contacts</TableHead>
              <TableHead>Sent</TableHead>
              <TableHead>Delivered</TableHead>
              <TableHead>Failed</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Scheduled</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {smsCampaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell className="font-medium">{campaign.name}</TableCell>
                <TableCell>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">{campaign.senderId}</code>
                </TableCell>
                <TableCell>{campaign.contacts.toLocaleString()}</TableCell>
                <TableCell>{campaign.sent.toLocaleString()}</TableCell>
                <TableCell className="text-green-600">{campaign.delivered.toLocaleString()}</TableCell>
                <TableCell className="text-red-600">{campaign.failed.toLocaleString()}</TableCell>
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
                <TableCell className="text-sm text-gray-500">
                  {campaign.scheduled || "-"}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-white p-6 space-y-4">
          <h3 className="font-semibold">Character Count Calculator</h3>
          <div className="space-y-2">
            <textarea 
              className="w-full min-h-32 p-3 border rounded-lg resize-none text-sm"
              placeholder="Type your SMS message here to calculate character count and message parts..."
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>Characters: 0 / 160</span>
              <span>Messages: 1</span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-white p-6 space-y-4">
          <h3 className="font-semibold">Sender ID Management</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <div className="font-medium">COMPANY</div>
                <div className="text-xs text-gray-500">Verified</div>
              </div>
              <Badge variant="default">Active</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <div className="font-medium">VERIFY</div>
                <div className="text-xs text-gray-500">Verified</div>
              </div>
              <Badge variant="default">Active</Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <div className="font-medium">PROMO</div>
                <div className="text-xs text-gray-500">Verified</div>
              </div>
              <Badge variant="default">Active</Badge>
            </div>
            <Button variant="outline" className="w-full gap-2">
              <Plus className="h-4 w-4" />
              Add Sender ID
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
