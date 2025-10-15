'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Calendar, Grid, BarChart3, Bell, TrendingUp, Settings, Plus } from 'lucide-react';
import { ParentSelector } from './parent-selector';
import { VariantGrid } from './variant-grid';
import { CalendarGridView } from './calendar-grid-view';
import { BulkAllocationModal } from './bulk-allocation-modal';
import { AvailabilityAnalytics } from './availability-analytics';
import { AvailabilityAlerts } from './availability-alerts';
import { AvailabilityForecasting } from './availability-forecasting';
import { AvailabilitySettings } from './availability-settings';

export function AvailabilityCalendar() {
  const [selectedParentId, setSelectedParentId] = useState<string>('');
  const [selectedVariants, setSelectedVariants] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'by-product' | 'calendar-grid' | 'analytics' | 'alerts' | 'forecasting' | 'settings'>('by-product');
  const [showBulkModal, setShowBulkModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <ParentSelector
            selectedParentId={selectedParentId}
            onParentChange={setSelectedParentId}
          />
          
          {selectedParentId && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowBulkModal(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Bulk Allocation
            </Button>
          )}
        </div>

        <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as any)}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="by-product" className="flex items-center gap-2">
              <Grid className="h-4 w-4" />
              By Product
            </TabsTrigger>
            <TabsTrigger value="calendar-grid" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Calendar
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Alerts
            </TabsTrigger>
            <TabsTrigger value="forecasting" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Forecast
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <Tabs value={viewMode}>
        <TabsContent value="by-product">
          {selectedParentId ? (
            <VariantGrid 
              parentProductId={selectedParentId}
              selectedVariants={selectedVariants}
              onVariantsChange={setSelectedVariants}
            />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Select a Product</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Choose a parent product above to view and manage availability for its variants.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="calendar-grid">
          {selectedVariants.length > 0 ? (
            <CalendarGridView 
              variantIds={selectedVariants}
            />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Select Variants</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Select specific variants from the "By Product" view to see their availability in calendar format.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="analytics">
          <AvailabilityAnalytics 
            parentProductId={selectedParentId}
            variantIds={selectedVariants}
          />
        </TabsContent>

        <TabsContent value="alerts">
          <AvailabilityAlerts />
        </TabsContent>

        <TabsContent value="forecasting">
          <AvailabilityForecasting 
            parentProductId={selectedParentId}
            variantIds={selectedVariants}
          />
        </TabsContent>

        <TabsContent value="settings">
          <AvailabilitySettings />
        </TabsContent>
      </Tabs>

      {/* Bulk Allocation Modal */}
      {showBulkModal && (
        <BulkAllocationModal
          parentProductId={selectedParentId}
          isOpen={showBulkModal}
          onClose={() => setShowBulkModal(false)}
        />
      )}
    </div>
  );
}
