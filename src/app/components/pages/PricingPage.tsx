import { DollarSign, Phone, MessageCircle, MessageSquare, Hash, CreditCard, Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const pricingData = [
  { service: "Voice Calls", unit: "per minute", price: "$0.010", regions: "US, Canada" },
  { service: "Voice Calls", unit: "per minute", price: "$0.025", regions: "UK, Europe" },
  { service: "Voice Calls", unit: "per minute", price: "$0.035", regions: "Asia Pacific" },
  { service: "SMS", unit: "per message", price: "$0.0075", regions: "US, Canada" },
  { service: "SMS", unit: "per message", price: "$0.012", regions: "UK, Europe" },
  { service: "SMS", unit: "per message", price: "$0.018", regions: "Asia Pacific" },
  { service: "WhatsApp", unit: "per message", price: "$0.005", regions: "Marketing" },
  { service: "WhatsApp", unit: "per message", price: "$0.004", regions: "Utility" },
  { service: "WhatsApp", unit: "per message", price: "$0.002", regions: "Authentication" },
];

const invoices = [
  { id: "INV-2026-001", date: "Feb 1, 2026", amount: "$3,245.80", status: "Paid" },
  { id: "INV-2026-002", date: "Jan 1, 2026", amount: "$2,987.45", status: "Paid" },
  { id: "INV-2025-024", date: "Dec 1, 2025", amount: "$3,102.20", status: "Paid" },
  { id: "INV-2025-023", date: "Nov 1, 2025", amount: "$2,845.90", status: "Paid" },
];

export function PricingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Pricing & Billing</h1>
        <p className="text-sm text-gray-500 mt-1">Manage costs, view pricing, and track usage</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Current Balance</CardTitle>
            <CreditCard className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$12,487.50</div>
            <p className="text-xs text-gray-500 mt-1">Available credits</p>
            <Button className="w-full mt-4" size="sm">Add Funds</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">This Month</CardTitle>
            <DollarSign className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,156.47</div>
            <p className="text-xs text-gray-500 mt-1">Feb 1 - Feb 5</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Estimated Daily</CardTitle>
            <DollarSign className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$289.12</div>
            <p className="text-xs text-gray-500 mt-1">Based on usage</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-white">
          <div className="border-b p-6">
            <h2 className="font-semibold">Rate Card</h2>
            <p className="text-sm text-gray-500 mt-1">Current pricing for all services</p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Region/Type</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricingData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.service}</TableCell>
                  <TableCell className="text-sm text-gray-600">{item.unit}</TableCell>
                  <TableCell className="text-sm text-gray-600">{item.regions}</TableCell>
                  <TableCell className="text-right font-medium">{item.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border bg-white p-6">
            <h2 className="font-semibold mb-4">Usage Estimator</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="calls">Voice Calls (minutes/month)</Label>
                <Input id="calls" type="number" placeholder="10000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sms">SMS Messages (count/month)</Label>
                <Input id="sms" type="number" placeholder="50000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp">WhatsApp Messages (count/month)</Label>
                <Input id="whatsapp" type="number" placeholder="25000" />
              </div>
              
              <div className="rounded-lg bg-blue-50 p-4 mt-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Estimated Monthly Cost</span>
                  <span className="text-2xl font-bold text-blue-700">$625.00</span>
                </div>
              </div>

              <Button className="w-full">Calculate</Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Number Rental Costs</CardTitle>
              <CardDescription>Monthly recurring charges</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Local Numbers (5)</span>
                </div>
                <span className="font-medium">$12.50/mo</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Toll-free Numbers (2)</span>
                </div>
                <span className="font-medium">$10.00/mo</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-sm">Total</span>
                  <span>$22.50/mo</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="rounded-lg border bg-white">
        <div className="border-b p-6 flex items-center justify-between">
          <div>
            <h2 className="font-semibold">Billing History</h2>
            <p className="text-sm text-gray-500 mt-1">View and download past invoices</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Download All
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-mono">{invoice.id}</TableCell>
                <TableCell>{invoice.date}</TableCell>
                <TableCell className="font-medium">{invoice.amount}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                    {invoice.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Download className="h-3 w-3" />
                    Download
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
