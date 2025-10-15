'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Settings, 
  Clock, 
  Bell, 
  Shield, 
  Target,
  Save,
  RefreshCw
} from 'lucide-react';

interface AvailabilitySettings {
  autoReleaseEnabled: boolean;
  defaultReleaseDays: number;
  lowStockThreshold: number;
  highUtilizationThreshold: number;
  alertFrequency: 'immediate' | 'hourly' | 'daily';
  notificationChannels: string[];
  bookingBuffer: number;
  maxAdvanceBooking: number;
  minStayOverride: boolean;
  weekendPricing: boolean;
  dynamicPricing: boolean;
}

export function AvailabilitySettings() {
  const [settings, setSettings] = useState<AvailabilitySettings>({
    autoReleaseEnabled: true,
    defaultReleaseDays: 7,
    lowStockThreshold: 2,
    highUtilizationThreshold: 90,
    alertFrequency: 'immediate',
    notificationChannels: ['email', 'dashboard'],
    bookingBuffer: 0,
    maxAdvanceBooking: 365,
    minStayOverride: false,
    weekendPricing: false,
    dynamicPricing: false,
  });

  const [isDirty, setIsDirty] = useState(false);

  const updateSetting = <K extends keyof AvailabilitySettings>(
    key: K,
    value: AvailabilitySettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setIsDirty(true);
  };

  const handleSave = () => {
    // TODO: Implement save to backend
    console.log('Saving settings:', settings);
    setIsDirty(false);
  };

  const handleReset = () => {
    // Reset to default values
    setSettings({
      autoReleaseEnabled: true,
      defaultReleaseDays: 7,
      lowStockThreshold: 2,
      highUtilizationThreshold: 90,
      alertFrequency: 'immediate',
      notificationChannels: ['email', 'dashboard'],
      bookingBuffer: 0,
      maxAdvanceBooking: 365,
      minStayOverride: false,
      weekendPricing: false,
      dynamicPricing: false,
    });
    setIsDirty(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Availability Settings</h3>
          <p className="text-sm text-muted-foreground">
            Configure global availability rules and policies
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isDirty && (
            <Badge variant="outline" className="border-amber-500 text-amber-700">
              Unsaved Changes
            </Badge>
          )}
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button size="sm" onClick={handleSave} disabled={!isDirty}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Alerts
          </TabsTrigger>
          <TabsTrigger value="policies" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Policies
          </TabsTrigger>
          <TabsTrigger value="automation" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Automation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Release Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-Release Enabled</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically release held inventory after expiry
                    </p>
                  </div>
                  <Switch
                    checked={settings.autoReleaseEnabled}
                    onCheckedChange={(checked) => updateSetting('autoReleaseEnabled', checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Default Release Days</Label>
                  <Input
                    type="number"
                    value={settings.defaultReleaseDays}
                    onChange={(e) => updateSetting('defaultReleaseDays', parseInt(e.target.value))}
                    min="0"
                    max="30"
                  />
                  <p className="text-sm text-muted-foreground">
                    Days before service date when allocations are released
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Booking Buffer (days)</Label>
                  <Input
                    type="number"
                    value={settings.bookingBuffer}
                    onChange={(e) => updateSetting('bookingBuffer', parseInt(e.target.value))}
                    min="0"
                    max="7"
                  />
                  <p className="text-sm text-muted-foreground">
                    Additional days to block after each booking
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Booking Limits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Maximum Advance Booking (days)</Label>
                  <Input
                    type="number"
                    value={settings.maxAdvanceBooking}
                    onChange={(e) => updateSetting('maxAdvanceBooking', parseInt(e.target.value))}
                    min="30"
                    max="730"
                  />
                  <p className="text-sm text-muted-foreground">
                    How far in advance customers can book
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Min Stay Override</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow override of minimum stay requirements
                    </p>
                  </div>
                  <Switch
                    checked={settings.minStayOverride}
                    onCheckedChange={(checked) => updateSetting('minStayOverride', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Threshold Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Low Stock Threshold</Label>
                  <Input
                    type="number"
                    value={settings.lowStockThreshold}
                    onChange={(e) => updateSetting('lowStockThreshold', parseInt(e.target.value))}
                    min="1"
                    max="10"
                  />
                  <p className="text-sm text-muted-foreground">
                    Alert when available units drop below this number
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>High Utilization Threshold (%)</Label>
                  <Input
                    type="number"
                    value={settings.highUtilizationThreshold}
                    onChange={(e) => updateSetting('highUtilizationThreshold', parseInt(e.target.value))}
                    min="50"
                    max="100"
                  />
                  <p className="text-sm text-muted-foreground">
                    Alert when utilization exceeds this percentage
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Notification Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Alert Frequency</Label>
                  <Select
                    value={settings.alertFrequency}
                    onValueChange={(value: any) => updateSetting('alertFrequency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate</SelectItem>
                      <SelectItem value="hourly">Hourly Digest</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Notification Channels</Label>
                  <div className="space-y-2">
                    {['email', 'dashboard', 'slack', 'webhook'].map((channel) => (
                      <div key={channel} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={channel}
                          checked={settings.notificationChannels.includes(channel)}
                          onChange={(e) => {
                            const channels = e.target.checked
                              ? [...settings.notificationChannels, channel]
                              : settings.notificationChannels.filter(c => c !== channel);
                            updateSetting('notificationChannels', channels);
                          }}
                          className="rounded"
                        />
                        <Label htmlFor={channel} className="text-sm capitalize">
                          {channel}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="policies" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Allocation Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Committed Allocation</div>
                    <div className="text-xs text-blue-600">
                      Fixed quantity with guaranteed availability
                    </div>
                  </div>
                  
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="text-sm font-medium text-amber-800">On-Request Allocation</div>
                    <div className="text-xs text-amber-600">
                      Requires supplier confirmation before booking
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Freesale Allocation</div>
                    <div className="text-xs text-green-600">
                      Unlimited availability until manually stopped
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Release Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Auto-Release on Expiry</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically release held inventory when options expire
                      </p>
                    </div>
                    <Switch checked={true} disabled />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Release on Cancellation</Label>
                      <p className="text-sm text-muted-foreground">
                        Immediately release inventory when bookings are cancelled
                      </p>
                    </div>
                    <Switch checked={true} disabled />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Grace Period</Label>
                      <p className="text-sm text-muted-foreground">
                        15-minute grace period before releasing expired options
                      </p>
                    </div>
                    <Switch checked={true} disabled />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="automation" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Dynamic Pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Dynamic Pricing</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically adjust prices based on demand
                    </p>
                  </div>
                  <Switch
                    checked={settings.dynamicPricing}
                    onCheckedChange={(checked) => updateSetting('dynamicPricing', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Weekend Pricing</Label>
                    <p className="text-sm text-muted-foreground">
                      Apply premium pricing on weekends
                    </p>
                  </div>
                  <Switch
                    checked={settings.weekendPricing}
                    onCheckedChange={(checked) => updateSetting('weekendPricing', checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Automation Rules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="text-sm font-medium">Auto-Block Overbooked Dates</div>
                    <div className="text-xs text-muted-foreground">
                      Automatically block dates when overbooked
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-lg">
                    <div className="text-sm font-medium">Auto-Extend Release Periods</div>
                    <div className="text-xs text-muted-foreground">
                      Extend release periods during high demand
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-lg">
                    <div className="text-sm font-medium">Smart Allocation Distribution</div>
                    <div className="text-xs text-muted-foreground">
                      Distribute allocations based on historical demand
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
