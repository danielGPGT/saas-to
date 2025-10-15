'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { X, Edit, Square, Calendar, Package, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getAvailabilityCalendar, getAvailabilityStatus, getParentForVariant } from '@/lib/mock-data';
import { InventoryAllocation } from '@/lib/mock-data';

interface AvailabilityDetailPanelProps {
  variantId: string;
  date: string;
  isOpen: boolean;
  onClose: () => void;
}

export function AvailabilityDetailPanel({ variantId, date, isOpen, onClose }: AvailabilityDetailPanelProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (!isOpen) return null;

  const availability = getAvailabilityCalendar(variantId, date, date)[0];
  const status = availability ? getAvailabilityStatus(availability) : null;
  const parentProduct = getParentForVariant(variantId);

  if (!availability || !status || !parentProduct) {
    return (
      <Card className="fixed right-4 top-4 w-96 z-50">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>No Allocation Found</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            No availability allocation found for this variant and date.
          </p>
        </CardContent>
      </Card>
    );
  }

  const utilizationPercent = availability.totalQuantity 
    ? ((availability.totalQuantity - availability.availableQuantity) / availability.totalQuantity) * 100
    : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'limited':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'soldout':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'onrequest':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'blocked':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Card className="fixed right-4 top-4 w-96 z-50 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg">Availability Details</CardTitle>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Header Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{parentProduct.name}</span>
          </div>
          <div className="text-sm text-muted-foreground pl-6">
            {availability.variantName}
          </div>
          <div className="flex items-center gap-2 pl-6">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{format(new Date(date), 'EEEE, MMMM d, yyyy')}</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex justify-center">
          <Badge 
            variant="outline" 
            className={`${getStatusColor(status.status)} font-medium`}
          >
            {status.label}
          </Badge>
        </div>

        {/* Allocation Details */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Allotment Type:</span>
              <div className="font-medium capitalize">
                {availability.allotmentType.replace('_', ' ')}
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Release Days:</span>
              <div className="font-medium">{availability.releaseDays}</div>
            </div>
          </div>

          {availability.totalQuantity && (
            <>
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Utilization</span>
                  <span className="font-medium">{Math.round(utilizationPercent)}%</span>
                </div>
                <Progress value={utilizationPercent} className="h-2" />
              </div>

              {/* Breakdown */}
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total:</span>
                    <span className="font-medium">{availability.totalQuantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reserved:</span>
                    <span className="font-medium text-amber-600">{availability.reservedQuantity}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Booked:</span>
                    <span className="font-medium text-blue-600">{availability.bookedQuantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Blocked:</span>
                    <span className="font-medium text-gray-600">{availability.blockedQuantity}</span>
                  </div>
                </div>
              </div>

              {/* Available Highlight */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-green-800">Available:</span>
                  <span className="text-2xl font-bold text-green-800">
                    {availability.availableQuantity}
                  </span>
                </div>
              </div>
            </>
          )}

          {availability.allotmentType === 'freesale' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-blue-800">
                  Freesale allocation - unlimited availability
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Constraints */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Constraints</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Min Quantity:</span>
              <div className="font-medium">{availability.minQuantity}</div>
            </div>
            <div>
              <span className="text-muted-foreground">Max Quantity:</span>
              <div className="font-medium">{availability.maxQuantity || '∞'}</div>
            </div>
            {availability.minStayNights > 1 && (
              <div className="col-span-2">
                <span className="text-muted-foreground">Min Stay:</span>
                <div className="font-medium">{availability.minStayNights} nights</div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4 border-t">
          <Button variant="outline" size="sm" className="flex-1">
            <Edit className="h-4 w-4 mr-2" />
            Edit Allocation
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Square className="h-4 w-4 mr-2" />
            Block Date
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
