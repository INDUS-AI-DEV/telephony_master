import { Users, UserPlus, Phone, Hash } from "lucide-react";
import { KPICard } from "../KPICard";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

const agents = [
  { 
    id: 1, 
    agentId: "AGT-1042", 
    name: "Sarah Johnson", 
    email: "sarah.j@company.com",
    role: "Senior Agent", 
    status: "Active",
    assignedDIDs: ["+1 (800) 555-0198"],
    assignedGroups: ["VIP Customers", "Payment Follow-up"],
    callsToday: 142,
    avgDuration: "4m 32s"
  },
  { 
    id: 2, 
    agentId: "AGT-1038", 
    name: "Michael Chen", 
    email: "michael.c@company.com",
    role: "Agent", 
    status: "Active",
    assignedDIDs: ["+1 (415) 555-0123"],
    assignedGroups: ["General Support"],
    callsToday: 98,
    avgDuration: "3m 18s"
  },
  { 
    id: 3, 
    agentId: "AGT-1055", 
    name: "Emily Rodriguez", 
    email: "emily.r@company.com",
    role: "Agent", 
    status: "Offline",
    assignedDIDs: [],
    assignedGroups: ["Collections Team"],
    callsToday: 0,
    avgDuration: "0m 0s"
  },
  { 
    id: 4, 
    agentId: "AGT-1021", 
    name: "David Thompson", 
    email: "david.t@company.com",
    role: "Team Lead", 
    status: "Active",
    assignedDIDs: ["+1 (888) 555-0147"],
    assignedGroups: ["High Priority", "Escalations"],
    callsToday: 67,
    avgDuration: "6m 45s"
  },
  { 
    id: 5, 
    agentId: "AGT-1067", 
    name: "Jessica Williams", 
    email: "jessica.w@company.com",
    role: "Agent", 
    status: "Active",
    assignedDIDs: [],
    assignedGroups: ["Onboarding Calls"],
    callsToday: 124,
    avgDuration: "5m 12s"
  },
];

export function AgentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Agents & Users</h1>
        <p className="text-sm text-gray-500 mt-1">Manage agents, permissions, and assignments</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Agents"
          value="47"
          icon={<Users className="h-4 w-4" />}
        />
        <KPICard
          title="Active Now"
          value="32"
          icon={<Users className="h-4 w-4" />}
        />
        <KPICard
          title="Calls Today"
          value="431"
          icon={<Phone className="h-4 w-4" />}
        />
        <KPICard
          title="Avg Duration"
          value="4m 52s"
          icon={<Phone className="h-4 w-4" />}
        />
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Agent Directory</h2>
        <Button className="gap-2">
          <UserPlus className="h-4 w-4" />
          Add Agent
        </Button>
      </div>

      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Agent ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Calls Today</TableHead>
              <TableHead>Avg Duration</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agents.map((agent) => (
              <TableRow key={agent.id}>
                <TableCell>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">{agent.agentId}</code>
                </TableCell>
                <TableCell className="font-medium">{agent.name}</TableCell>
                <TableCell className="text-sm text-gray-600">{agent.email}</TableCell>
                <TableCell>
                  <Badge variant="outline">{agent.role}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${agent.status === "Active" ? "bg-green-500" : "bg-gray-300"}`} />
                    <span className="text-sm">{agent.status}</span>
                  </div>
                </TableCell>
                <TableCell className="font-medium">{agent.callsToday}</TableCell>
                <TableCell className="text-sm text-gray-600">{agent.avgDuration}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Manage</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-white">
          <div className="border-b p-4">
            <h3 className="font-semibold">Assigned DIDs</h3>
          </div>
          <div className="p-4 space-y-3">
            {agents.filter(a => a.assignedDIDs.length > 0).map((agent) => (
              <div key={agent.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium text-sm">{agent.name}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <Hash className="h-3 w-3" />
                    {agent.assignedDIDs.join(", ")}
                  </div>
                </div>
                <Button variant="ghost" size="sm">Edit</Button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border bg-white">
          <div className="border-b p-4">
            <h3 className="font-semibold">Group Assignments</h3>
          </div>
          <div className="p-4 space-y-3">
            {agents.slice(0, 4).map((agent) => (
              <div key={agent.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium text-sm">{agent.name}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {agent.assignedGroups.join(", ")}
                  </div>
                </div>
                <Button variant="ghost" size="sm">Edit</Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
