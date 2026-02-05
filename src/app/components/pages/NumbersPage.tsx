import { Hash, Plus, Globe, Phone } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const numbers = [
  { 
    id: 1, 
    number: "+1 (415) 555-0123", 
    country: "United States", 
    type: "Local", 
    status: "Active",
    assignedTo: "Payment Reminder Campaign",
    monthlyCost: "$2.50"
  },
  { 
    id: 2, 
    number: "+1 (800) 555-0198", 
    country: "United States", 
    type: "Toll-free", 
    status: "Active",
    assignedTo: "Agent ID: 1042",
    monthlyCost: "$5.00"
  },
  { 
    id: 3, 
    number: "+44 20 7946 0958", 
    country: "United Kingdom", 
    type: "Local", 
    status: "Active",
    assignedTo: "Customer Support",
    monthlyCost: "$3.20"
  },
  { 
    id: 4, 
    number: "+61 2 8063 4821", 
    country: "Australia", 
    type: "Local", 
    status: "Available",
    assignedTo: null,
    monthlyCost: "$2.80"
  },
  { 
    id: 5, 
    number: "+1 (888) 555-0147", 
    country: "United States", 
    type: "Toll-free", 
    status: "Active",
    assignedTo: "Collections Team",
    monthlyCost: "$5.00"
  },
];

export function NumbersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Numbers & DIDs</h1>
        <p className="text-sm text-gray-500 mt-1">Manage phone numbers and caller IDs</p>
      </div>

      <Tabs defaultValue="numbers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="numbers">My Numbers</TabsTrigger>
          <TabsTrigger value="buy">Buy Numbers</TabsTrigger>
        </TabsList>

        <TabsContent value="numbers" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold">Active Numbers</h2>
              <p className="text-sm text-gray-500">You have {numbers.length} numbers</p>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Buy New Number
            </Button>
          </div>

          <div className="rounded-lg border bg-white">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Number</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Monthly Cost</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {numbers.map((number) => (
                  <TableRow key={number.id}>
                    <TableCell className="font-mono font-medium">{number.number}</TableCell>
                    <TableCell className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-gray-400" />
                      {number.country}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{number.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={number.status === "Active" ? "default" : "secondary"}>
                        {number.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {number.assignedTo || <span className="text-gray-400">Unassigned</span>}
                    </TableCell>
                    <TableCell className="font-medium">{number.monthlyCost}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="ghost" size="sm">Reassign</Button>
                      <Button variant="ghost" size="sm" className="text-red-600">Release</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="buy" className="space-y-4">
          <div className="rounded-lg border bg-white p-6">
            <h2 className="text-lg font-semibold mb-6">Request New Phone Number</h2>
            
            <div className="max-w-2xl space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Select>
                    <SelectTrigger id="country">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      <SelectItem value="au">Australia</SelectItem>
                      <SelectItem value="de">Germany</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Number Type</Label>
                  <Select>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="local">Local</SelectItem>
                      <SelectItem value="tollfree">Toll-free</SelectItem>
                      <SelectItem value="mobile">Mobile</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="area">Area Code / City (Optional)</Label>
                <Input id="area" placeholder="e.g., 415, New York, London" />
              </div>

              <div className="rounded-lg border bg-blue-50 p-4">
                <h3 className="font-medium text-sm mb-2">Pricing Preview</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Setup Fee:</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly Rental:</span>
                    <span className="font-medium">$2.50/mo</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border bg-yellow-50 p-4 text-sm">
                <p className="font-medium mb-1">⚠️ Compliance Notice</p>
                <p className="text-gray-600">
                  Phone numbers may require identity verification and compliance documentation 
                  based on local regulations. Processing time: 1-3 business days.
                </p>
              </div>

              <div className="flex gap-3">
                <Button>Request Number</Button>
                <Button variant="outline">Cancel</Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
