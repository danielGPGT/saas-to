'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrendingUp, TrendingDown, AlertTriangle, Calendar, BarChart3 } from 'lucide-react';
import { mockAvailability, getAvailabilityStatus } from '@/lib/mock-data';

interface AvailabilityAnalyticsProps {
  parentProductId?: string;
  variantIds?: string[];
}

export function AvailabilityAnalytics({ parentProductId, variantIds }: AvailabilityAnalyticsProps) {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedMetric, setSelectedMetric] = useState<'utilization' | 'revenue' | 'trends'>('utilization');

  // Filter availability data based on props
  const filteredAvailability = useMemo(() => {
    let filtered = mockAvailability;
    
    if (parentProductId) {
      filtered = filtered.filter(alloc => 
        alloc.parentProductName === mockAvailability.find(a => a.parentProductId === parentProductId)?.parentProductName
      );
    }
    
    if (variantIds && variantIds.length > 0) {
      filtered = filtered.filter(alloc => variantIds.includes(alloc.variantId));
    }
    
    return filtered;
  }, [parentProductId, variantIds]);

  // Calculate analytics metrics
  const analytics = useMemo(() => {
    const totalAllocations = filteredAvailability.length;
    const totalCapacity = filteredAvailability.reduce((sum, alloc) => sum + (alloc.totalQuantity || 0), 0);
    const totalBooked = filteredAvailability.reduce((sum, alloc) => sum + alloc.bookedQuantity, 0);
    const totalReserved = filteredAvailability.reduce((sum, alloc) => sum + alloc.reservedQuantity, 0);
    const totalBlocked = filteredAvailability.reduce((sum, alloc) => sum + alloc.blockedQuantity, 0);
    const totalAvailable = filteredAvailability.reduce((sum, alloc) => sum + alloc.availableQuantity, 0);
    
    const utilizationRate = totalCapacity > 0 ? (totalBooked / totalCapacity) * 100 : 0;
    const reservationRate = totalCapacity > 0 ? (totalReserved / totalCapacity) * 100 : 0;
    const blockageRate = totalCapacity > 0 ? (totalBlocked / totalCapacity) * 100 : 0;
    
    // Status distribution
    const statusDistribution = filteredAvailability.reduce((acc, alloc) => {
      const status = getAvailabilityStatus(alloc);
      acc[status.status] = (acc[status.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Revenue potential (using mock selling prices)
    const estimatedRevenue = filteredAvailability.reduce((sum, alloc) => {
      // Mock pricing - in real app this would come from variant pricing
      const mockPrice = alloc.variantName.includes('Deluxe') ? 225 : 
                       alloc.variantName.includes('Presidential') ? 650 : 150;
      return sum + (alloc.bookedQuantity * mockPrice);
    }, 0);

    const potentialRevenue = filteredAvailability.reduce((sum, alloc) => {
      const mockPrice = alloc.variantName.includes('Deluxe') ? 225 : 
                       alloc.variantName.includes('Presidential') ? 650 : 150;
      return sum + (alloc.availableQuantity * mockPrice);
    }, 0);

    return {
      totalAllocations,
      totalCapacity,
      totalBooked,
      totalReserved,
      totalBlocked,
      totalAvailable,
      utilizationRate,
      reservationRate,
      blockageRate,
      statusDistribution,
      estimatedRevenue,
      potentialRevenue
    };
  }, [filteredAvailability]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'limited': return 'bg-amber-100 text-amber-800';
      case 'soldout': return 'bg-red-100 text-red-800';
      case 'onrequest': return 'bg-blue-100 text-blue-800';
      case 'blocked': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Availability Analytics</h3>
          <p className="text-sm text-muted-foreground">
            {analytics.totalAllocations} allocation records analyzed
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={timeRange} onValueChange={(value: any) => setTimeRange(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedMetric} onValueChange={(value: any) => setSelectedMetric(value)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="utilization">Utilization</SelectItem>
              <SelectItem value="revenue">Revenue Impact</SelectItem>
              <SelectItem value="trends">Trends</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilization Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.utilizationRate.toFixed(1)}%</div>
            <div className="text-xs text-muted-foreground">
              {analytics.totalBooked} of {analytics.totalCapacity} units
            </div>
            <Progress value={analytics.utilizationRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reserved Rate</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.reservationRate.toFixed(1)}%</div>
            <div className="text-xs text-muted-foreground">
              {analytics.totalReserved} units on hold
            </div>
            <Progress value={analytics.reservationRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blockage Rate</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.blockageRate.toFixed(1)}%</div>
            <div className="text-xs text-muted-foreground">
              {analytics.totalBlocked} units blocked
            </div>
            <Progress value={analytics.blockageRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Units</CardTitle>
            <BarChart3 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalAvailable}</div>
            <div className="text-xs text-muted-foreground">
              Ready for booking
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Tabs value={selectedMetric} onValueChange={(value: any) => setSelectedMetric(value)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="utilization">Utilization Analysis</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Impact</TabsTrigger>
          <TabsTrigger value="trends">Status Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="utilization" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Capacity Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Booked</span>
                    <span className="font-medium">{analytics.totalBooked}</span>
                  </div>
                  <Progress value={(analytics.totalBooked / analytics.totalCapacity) * 100} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Reserved</span>
                    <span className="font-medium">{analytics.totalReserved}</span>
                  </div>
                  <Progress value={(analytics.totalReserved / analytics.totalCapacity) * 100} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Blocked</span>
                    <span className="font-medium">{analytics.totalBlocked}</span>
                  </div>
                  <Progress value={(analytics.totalBlocked / analytics.totalCapacity) * 100} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Available</span>
                    <span className="font-medium">{analytics.totalAvailable}</span>
                  </div>
                  <Progress value={(analytics.totalAvailable / analytics.totalCapacity) * 100} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(analytics.statusDistribution).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between">
                      <Badge className={getStatusColor(status)}>
                        {status.replace('_', ' ')}
                      </Badge>
                      <span className="font-medium">{count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Confirmed Revenue</span>
                    <span className="font-bold text-green-600">
                      ${analytics.estimatedRevenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Potential Revenue</span>
                    <span className="font-bold text-blue-600">
                      ${analytics.potentialRevenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-sm font-medium">Total Opportunity</span>
                    <span className="font-bold">
                      ${(analytics.estimatedRevenue + analytics.potentialRevenue).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Optimization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="text-sm font-medium text-green-800">High Utilization</div>
                    <div className="text-xs text-green-600">
                      {analytics.utilizationRate > 80 ? 'Excellent' : 
                       analytics.utilizationRate > 60 ? 'Good' : 'Needs improvement'}
                    </div>
                  </div>
                  
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Revenue Potential</div>
                    <div className="text-xs text-blue-600">
                      ${analytics.potentialRevenue.toLocaleString()} in available inventory
                    </div>
                  </div>
                  
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="text-sm font-medium text-amber-800">Blocked Revenue</div>
                    <div className="text-xs text-amber-600">
                      {analytics.totalBlocked} units generating no revenue
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Availability Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Trend analysis coming soon...</p>
                <p className="text-sm">This will show historical utilization patterns and forecasting</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
