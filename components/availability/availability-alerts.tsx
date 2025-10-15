'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  AlertTriangle, 
  Clock, 
  TrendingDown, 
  TrendingUp, 
  Calendar,
  X,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';
import { mockAvailability, getAvailabilityStatus } from '@/lib/mock-data';

interface AlertItem {
  id: string;
  type: 'warning' | 'error' | 'info' | 'success';
  title: string;
  description: string;
  variantId: string;
  variantName: string;
  parentProductName: string;
  date: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  actionRequired: boolean;
  createdAt: string;
}

export function AvailabilityAlerts() {
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());
  const [selectedTab, setSelectedTab] = useState<'all' | 'warnings' | 'errors' | 'info'>('all');

  // Generate alerts based on availability data
  const alerts = useMemo((): AlertItem[] => {
    const alertList: AlertItem[] = [];
    const now = new Date();
    
    mockAvailability.forEach(alloc => {
      const status = getAvailabilityStatus(alloc);
      const allocationDate = new Date(alloc.allocationDate);
      const daysUntil = Math.floor((allocationDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      
      // Critical alerts
      if (alloc.availableQuantity === 0 && alloc.allotmentType === 'committed') {
        alertList.push({
          id: `soldout-${alloc.id}`,
          type: 'error',
          title: 'Inventory Sold Out',
          description: `${alloc.variantName} is completely sold out for ${alloc.allocationDate}`,
          variantId: alloc.productVariantId,
          variantName: alloc.variantName,
          parentProductName: alloc.parentProductName,
          date: alloc.allocationDate,
          severity: 'high',
          actionRequired: true,
          createdAt: now.toISOString()
        });
      }
      
      // Low availability warnings
      if (alloc.availableQuantity > 0 && alloc.availableQuantity <= 2 && alloc.allotmentType === 'committed') {
        alertList.push({
          id: `low-${alloc.id}`,
          type: 'warning',
          title: 'Low Availability',
          description: `Only ${alloc.availableQuantity} units left for ${alloc.variantName} on ${alloc.allocationDate}`,
          variantId: alloc.productVariantId,
          variantName: alloc.variantName,
          parentProductName: alloc.parentProductName,
          date: alloc.allocationDate,
          severity: 'medium',
          actionRequired: true,
          createdAt: now.toISOString()
        });
      }
      
      // High blockage alerts
      if (alloc.blockedQuantity > 0 && (alloc.blockedQuantity / (alloc.totalQuantity || 1)) > 0.3) {
        alertList.push({
          id: `blocked-${alloc.id}`,
          type: 'warning',
          title: 'High Blockage Rate',
          description: `${alloc.blockedQuantity} of ${alloc.totalQuantity} units blocked for ${alloc.variantName}`,
          variantId: alloc.productVariantId,
          variantName: alloc.variantName,
          parentProductName: alloc.parentProductName,
          date: alloc.allocationDate,
          severity: 'medium',
          actionRequired: true,
          createdAt: now.toISOString()
        });
      }
      
      // Release period warnings
      if (daysUntil <= alloc.releaseDays && daysUntil > 0) {
        alertList.push({
          id: `release-${alloc.id}`,
          type: 'info',
          title: 'Approaching Release Period',
          description: `${alloc.variantName} will release in ${daysUntil} days (${alloc.releaseDays} day policy)`,
          variantId: alloc.productVariantId,
          variantName: alloc.variantName,
          parentProductName: alloc.parentProductName,
          date: alloc.allocationDate,
          severity: 'low',
          actionRequired: false,
          createdAt: now.toISOString()
        });
      }
      
      // High utilization success
      if (alloc.totalQuantity && (alloc.bookedQuantity / alloc.totalQuantity) > 0.9) {
        alertList.push({
          id: `utilization-${alloc.id}`,
          type: 'success',
          title: 'High Utilization',
          description: `${alloc.variantName} is ${Math.round((alloc.bookedQuantity / alloc.totalQuantity) * 100)}% utilized`,
          variantId: alloc.productVariantId,
          variantName: alloc.variantName,
          parentProductName: alloc.parentProductName,
          date: alloc.allocationDate,
          severity: 'low',
          actionRequired: false,
          createdAt: now.toISOString()
        });
      }
    });
    
    return alertList.sort((a, b) => {
      // Sort by severity first, then by date
      const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      const severityDiff = severityOrder[b.severity] - severityOrder[a.severity];
      if (severityDiff !== 0) return severityDiff;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, []);

  const filteredAlerts = useMemo(() => {
    let filtered = alerts.filter(alert => !dismissedAlerts.has(alert.id));
    
    if (selectedTab !== 'all') {
      filtered = filtered.filter(alert => alert.type === selectedTab);
    }
    
    return filtered;
  }, [alerts, dismissedAlerts, selectedTab]);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      case 'warning': return <AlertCircle className="h-4 w-4" />;
      case 'info': return <Info className="h-4 w-4" />;
      case 'success': return <CheckCircle className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-500 bg-red-50';
      case 'high': return 'border-red-400 bg-red-25';
      case 'medium': return 'border-amber-400 bg-amber-25';
      case 'low': return 'border-blue-400 bg-blue-25';
      default: return 'border-gray-400 bg-gray-25';
    }
  };

  const handleDismissAlert = (alertId: string) => {
    setDismissedAlerts(prev => new Set([...prev, alertId]));
  };

  const alertCounts = {
    all: filteredAlerts.length,
    warnings: alerts.filter(a => a.type === 'warning' && !dismissedAlerts.has(a.id)).length,
    errors: alerts.filter(a => a.type === 'error' && !dismissedAlerts.has(a.id)).length,
    info: alerts.filter(a => a.type === 'info' && !dismissedAlerts.has(a.id)).length,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Availability Alerts</h3>
          <p className="text-sm text-muted-foreground">
            Real-time monitoring of inventory status
          </p>
        </div>
        <div className="flex items-center gap-2">
          {alertCounts.errors > 0 && (
            <Badge variant="destructive">
              {alertCounts.errors} Critical
            </Badge>
          )}
          {alertCounts.warnings > 0 && (
            <Badge variant="outline" className="border-amber-500 text-amber-700">
              {alertCounts.warnings} Warnings
            </Badge>
          )}
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={(value: any) => setSelectedTab(value)}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all" className="flex items-center gap-2">
            All
            {alertCounts.all > 0 && (
              <Badge variant="secondary" className="ml-1 h-5 px-1 text-xs">
                {alertCounts.all}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="errors" className="flex items-center gap-2">
            <AlertTriangle className="h-3 w-3" />
            Errors
            {alertCounts.errors > 0 && (
              <Badge variant="destructive" className="ml-1 h-5 px-1 text-xs">
                {alertCounts.errors}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="warnings" className="flex items-center gap-2">
            <AlertCircle className="h-3 w-3" />
            Warnings
            {alertCounts.warnings > 0 && (
              <Badge variant="outline" className="ml-1 h-5 px-1 text-xs border-amber-500 text-amber-700">
                {alertCounts.warnings}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="info" className="flex items-center gap-2">
            <Info className="h-3 w-3" />
            Info
            {alertCounts.info > 0 && (
              <Badge variant="secondary" className="ml-1 h-5 px-1 text-xs">
                {alertCounts.info}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="space-y-3">
          {filteredAlerts.length === 0 ? (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <div className="text-center text-muted-foreground">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p>No alerts for the selected category</p>
                  <p className="text-sm">Your inventory is running smoothly!</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            filteredAlerts.map((alert) => (
              <Alert key={alert.id} className={`${getSeverityColor(alert.severity)} relative`}>
                <div className="flex items-start gap-3">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1 space-y-1">
                    <AlertTitle className="flex items-center gap-2">
                      {alert.title}
                      <Badge variant="outline" className="text-xs">
                        {alert.severity}
                      </Badge>
                      {alert.actionRequired && (
                        <Badge variant="destructive" className="text-xs">
                          Action Required
                        </Badge>
                      )}
                    </AlertTitle>
                    <AlertDescription>
                      <div className="space-y-1">
                        <p>{alert.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {alert.parentProductName}
                          </span>
                          <span>{alert.variantName}</span>
                          <span>{alert.date}</span>
                        </div>
                      </div>
                    </AlertDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDismissAlert(alert.id)}
                    className="h-6 w-6 p-0 hover:bg-transparent"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </Alert>
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      {filteredAlerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <TrendingUp className="h-4 w-4 mr-2" />
                Increase Allocations
              </Button>
              <Button variant="outline" size="sm">
                <Clock className="h-4 w-4 mr-2" />
                Adjust Release Days
              </Button>
              <Button variant="outline" size="sm">
                <TrendingDown className="h-4 w-4 mr-2" />
                Review Blockages
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
