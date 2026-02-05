import { Settings as SettingsIcon, Bell, Lock, Database, Webhook } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage system preferences and configurations</p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>Configure how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-notif">Email Notifications</Label>
                <p className="text-sm text-gray-500">Receive daily summary emails</p>
              </div>
              <Switch id="email-notif" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="failed-notif">Failed Campaign Alerts</Label>
                <p className="text-sm text-gray-500">Get notified when campaigns fail</p>
              </div>
              <Switch id="failed-notif" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="low-balance">Low Balance Warning</Label>
                <p className="text-sm text-gray-500">Alert when balance is below threshold</p>
              </div>
              <Switch id="low-balance" defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              API Keys
            </CardTitle>
            <CardDescription>Manage your API credentials</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="api-key">Production API Key</Label>
              <div className="flex gap-2">
                <Input 
                  id="api-key" 
                  type="password" 
                  value="live_key_placeholder" 
                  readOnly 
                  className="font-mono text-sm"
                />
                <Button variant="outline">Reveal</Button>
                <Button variant="outline">Copy</Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="test-key">Test API Key</Label>
              <div className="flex gap-2">
                <Input 
                  id="test-key" 
                  type="password" 
                  value="test_key_placeholder" 
                  readOnly 
                  className="font-mono text-sm"
                />
                <Button variant="outline">Reveal</Button>
                <Button variant="outline">Copy</Button>
              </div>
            </div>
            <div className="pt-2">
              <Button variant="destructive" size="sm">Regenerate Keys</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Webhook className="h-5 w-5" />
              Webhooks
            </CardTitle>
            <CardDescription>Configure webhook endpoints for real-time events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="webhook-url">Webhook URL</Label>
              <Input 
                id="webhook-url" 
                type="url" 
                placeholder="https://your-domain.com/webhooks" 
              />
            </div>
            <div className="space-y-3">
              <Label>Events to Subscribe</Label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="call-completed" defaultChecked className="h-4 w-4" />
                  <Label htmlFor="call-completed" className="font-normal">call.completed</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="call-failed" defaultChecked className="h-4 w-4" />
                  <Label htmlFor="call-failed" className="font-normal">call.failed</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="message-delivered" defaultChecked className="h-4 w-4" />
                  <Label htmlFor="message-delivered" className="font-normal">message.delivered</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="campaign-completed" className="h-4 w-4" />
                  <Label htmlFor="campaign-completed" className="font-normal">campaign.completed</Label>
                </div>
              </div>
            </div>
            <Button>Save Webhook Configuration</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Data & Privacy
            </CardTitle>
            <CardDescription>Manage data retention and privacy settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="call-recording">Call Recording</Label>
                <p className="text-sm text-gray-500">Enable recording for all calls</p>
              </div>
              <Switch id="call-recording" />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="retention">Data Retention Period</Label>
              <select 
                id="retention" 
                className="w-full rounded-md border p-2 text-sm"
              >
                <option value="30">30 days</option>
                <option value="90" selected>90 days</option>
                <option value="180">180 days</option>
                <option value="365">1 year</option>
              </select>
            </div>
            <div className="pt-2">
              <Button variant="outline" size="sm">Export All Data</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
