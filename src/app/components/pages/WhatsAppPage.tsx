import { MessageCircle, Plus, Send, Clock, CheckCircle2, XCircle } from "lucide-react";
import { KPICard } from "../KPICard";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const campaigns = [
  { 
    id: 1, 
    name: "Flash Sale Notification", 
    template: "sale_announcement_v2", 
    contacts: 8500, 
    sent: 8500,
    delivered: 8245, 
    failed: 255,
    status: "Completed" 
  },
  { 
    id: 2, 
    name: "Payment Reminder", 
    template: "payment_reminder", 
    contacts: 3200, 
    sent: 2100,
    delivered: 2050, 
    failed: 50,
    status: "Active" 
  },
  { 
    id: 3, 
    name: "Order Status Update", 
    template: "order_shipped", 
    contacts: 5600, 
    sent: 5600,
    delivered: 5485, 
    failed: 115,
    status: "Completed" 
  },
  { 
    id: 4, 
    name: "Customer Survey", 
    template: "feedback_request", 
    contacts: 1200, 
    sent: 450,
    delivered: 440, 
    failed: 10,
    status: "Active" 
  },
];

const templates = [
  { id: 1, name: "sale_announcement_v2", status: "Approved", category: "Marketing", language: "en" },
  { id: 2, name: "payment_reminder", status: "Approved", category: "Transactional", language: "en" },
  { id: 3, name: "order_shipped", status: "Approved", category: "Transactional", language: "en" },
  { id: 4, name: "feedback_request", status: "Approved", category: "Marketing", language: "en" },
  { id: 5, name: "welcome_message_v3", status: "Pending", category: "Marketing", language: "en" },
];

export function WhatsAppPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">WhatsApp Business</h1>
        <p className="text-sm text-gray-500 mt-1">Manage WhatsApp campaigns and templates</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Messages Sent Today"
          value="12,847"
          change="+22.4%"
          trend="up"
          icon={<Send className="h-4 w-4" />}
        />
        <KPICard
          title="Delivered"
          value="12,220"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <KPICard
          title="Failed"
          value="430"
          icon={<XCircle className="h-4 w-4" />}
        />
        <KPICard
          title="Pending"
          value="197"
          icon={<Clock className="h-4 w-4" />}
        />
      </div>

      <Tabs defaultValue="campaigns" className="space-y-4">
        <TabsList>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">WhatsApp Campaigns</h2>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Campaign
            </Button>
          </div>

          <div className="rounded-lg border bg-white">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign Name</TableHead>
                  <TableHead>Template</TableHead>
                  <TableHead>Total Contacts</TableHead>
                  <TableHead>Sent</TableHead>
                  <TableHead>Delivered</TableHead>
                  <TableHead>Failed</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.map((campaign) => (
                  <TableRow key={campaign.id}>
                    <TableCell className="font-medium">{campaign.name}</TableCell>
                    <TableCell>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">{campaign.template}</code>
                    </TableCell>
                    <TableCell>{campaign.contacts.toLocaleString()}</TableCell>
                    <TableCell>{campaign.sent.toLocaleString()}</TableCell>
                    <TableCell className="text-green-600">{campaign.delivered.toLocaleString()}</TableCell>
                    <TableCell className="text-red-600">{campaign.failed.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={campaign.status === "Active" ? "default" : "secondary"}>
                        {campaign.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">View</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Message Templates</h2>
            <Button variant="outline" className="gap-2">
              <Plus className="h-4 w-4" />
              Create Template
            </Button>
          </div>

          <div className="rounded-lg border bg-white">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Template Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Language</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {templates.map((template) => (
                  <TableRow key={template.id}>
                    <TableCell>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">{template.name}</code>
                    </TableCell>
                    <TableCell>{template.category}</TableCell>
                    <TableCell className="uppercase">{template.language}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={template.status === "Approved" ? "default" : "outline"}
                        className={template.status === "Pending" ? "text-yellow-600 border-yellow-300" : ""}
                      >
                        {template.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Preview</Button>
                    </TableCell>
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
