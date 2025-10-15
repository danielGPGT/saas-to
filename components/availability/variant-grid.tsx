'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Calendar, Eye, Settings } from 'lucide-react';
import { getVariantsByParent, getAvailabilityCalendar, getAvailabilityStatus } from '@/lib/mock-data';
import { AvailabilityCell } from './availability-cell';
import { AvailabilityDetailPanel } from './availability-detail-panel';

interface VariantGridProps {
  parentProductId: string;
  selectedVariants: string[];
  onVariantsChange: (variantIds: string[]) => void;
}

export function VariantGrid({ parentProductId, selectedVariants, onVariantsChange }: VariantGridProps) {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [showDetailPanel, setShowDetailPanel] = useState(false);

  const variants = getVariantsByParent(parentProductId);
  
  // Generate next 14 days for the grid
  const generateDateRange = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const dateRange = generateDateRange();

  const handleVariantToggle = (variantId: string, checked: boolean) => {
    if (checked) {
      onVariantsChange([...selectedVariants, variantId]);
    } else {
      onVariantsChange(selectedVariants.filter(id => id !== variantId));
    }
  };

  const handleCellClick = (variantId: string, date: string) => {
    setSelectedVariantId(variantId);
    setSelectedDate(date);
    setShowDetailPanel(true);
  };

  const handleSelectAll = () => {
    if (selectedVariants.length === variants.length) {
      onVariantsChange([]);
    } else {
      onVariantsChange(variants.map(v => v.id));
    }
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="select-all"
              checked={selectedVariants.length === variants.length}
              onCheckedChange={handleSelectAll}
            />
            <label htmlFor="select-all" className="text-sm font-medium">
              Select All ({variants.length} variants)
            </label>
          </div>
          
          {selectedVariants.length > 0 && (
            <Badge variant="secondary">
              {selectedVariants.length} selected
            </Badge>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            View Calendar
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Bulk Edit
          </Button>
        </div>
      </div>

      {/* Grid */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="w-8 p-3 text-left">
                    <Checkbox
                      checked={selectedVariants.length === variants.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="w-64 p-3 text-left font-medium">Variants</th>
                  {dateRange.map(date => {
                    const dateObj = new Date(date);
                    const isToday = date === new Date().toISOString().split('T')[0];
                    return (
                      <th key={date} className="w-20 p-2 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`text-xs font-medium ${isToday ? 'text-primary' : ''}`}>
                            {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                          </span>
                          <span className={`text-sm ${isToday ? 'font-bold text-primary' : ''}`}>
                            {dateObj.getDate()}
                          </span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {variants.map((variant) => {
                  const isSelected = selectedVariants.includes(variant.id);
                  
                  return (
                    <tr key={variant.id} className="border-b hover:bg-muted/50">
                      <td className="p-3">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={(checked) => handleVariantToggle(variant.id, checked as boolean)}
                        />
                      </td>
                      <td className="p-3">
                        <div className="flex flex-col gap-1">
                          <div className="font-medium">{variant.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {variant.sku}
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {variant.status}
                            </Badge>
                            {variant.sellingPrice && (
                              <span className="text-xs text-muted-foreground">
                                ${variant.sellingPrice}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      {dateRange.map(date => {
                        const availability = getAvailabilityCalendar(variant.id, date, date)[0];
                        const status = availability ? getAvailabilityStatus(availability) : null;
                        
                        return (
                          <td key={date} className="p-2 text-center">
                            <AvailabilityCell
                              availability={availability}
                              status={status}
                              onClick={() => handleCellClick(variant.id, date)}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <div className="flex items-center gap-4 text-sm">
        <span className="font-medium">Legend:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-amber-500"></div>
          <span>Limited</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500"></div>
          <span>Sold Out</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-500"></div>
          <span>On Request</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gray-500"></div>
          <span>Blocked</span>
        </div>
      </div>

      {/* Detail Panel */}
      {showDetailPanel && selectedVariantId && selectedDate && (
        <AvailabilityDetailPanel
          variantId={selectedVariantId}
          date={selectedDate}
          isOpen={showDetailPanel}
          onClose={() => setShowDetailPanel(false)}
        />
      )}
    </div>
  );
}
