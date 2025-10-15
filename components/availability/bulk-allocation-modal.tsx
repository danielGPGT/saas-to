'use client';

import { useState } from 'react';
import { Calendar, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getVariantsByParent } from '@/lib/mock-data';
import { DatePickerWithRange } from '@/components/ui/date-range-picker';

interface BulkAllocationModalProps {
  parentProductId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function BulkAllocationModal({ parentProductId, isOpen, onClose }: BulkAllocationModalProps) {
  const [selectedVariants, setSelectedVariants] = useState<string[]>([]);
  const [allotmentType, setAllotmentType] = useState<'committed' | 'on_request' | 'freesale'>('committed');
  const [totalQuantity, setTotalQuantity] = useState<number>(10);
  const [releaseDays, setReleaseDays] = useState<number>(7);
  const [minQuantity, setMinQuantity] = useState<number>(1);
  const [maxQuantity, setMaxQuantity] = useState<number | null>(null);
  const [minStayNights, setMinStayNights] = useState<number>(1);
  const [selectedDays, setSelectedDays] = useState<boolean[]>([true, true, true, true, true, true, true]); // Sun-Sat
  const [blackoutDates, setBlackoutDates] = useState<string[]>([]);

  const variants = getVariantsByParent(parentProductId);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handleVariantToggle = (variantId: string, checked: boolean) => {
    if (checked) {
      setSelectedVariants([...selectedVariants, variantId]);
    } else {
      setSelectedVariants(selectedVariants.filter(id => id !== variantId));
    }
  };

  const handleSelectAllVariants = () => {
    if (selectedVariants.length === variants.length) {
      setSelectedVariants([]);
    } else {
      setSelectedVariants(variants.map(v => v.id));
    }
  };

  const handleDayToggle = (index: number) => {
    const newDays = [...selectedDays];
    newDays[index] = !newDays[index];
    setSelectedDays(newDays);
  };

  const calculateAllocations = () => {
    // This would calculate how many allocation records will be created
    const selectedDayCount = selectedDays.filter(Boolean).length;
    const estimatedDays = 30; // Rough estimate for date range
    const estimatedRecords = selectedVariants.length * estimatedDays * (selectedDayCount / 7);
    
    return Math.round(estimatedRecords);
  };

  const handleSubmit = () => {
    // TODO: Implement bulk allocation creation
    console.log('Creating bulk allocations:', {
      parentProductId,
      selectedVariants,
      allotmentType,
      totalQuantity,
      releaseDays,
      minQuantity,
      maxQuantity,
      minStayNights,
      selectedDays,
      blackoutDates
    });
    
    // Close modal after submission
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Bulk Allocation Setup
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Step 1: Select Variants */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">1. Select Variants</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="select-all-variants"
                  checked={selectedVariants.length === variants.length}
                  onCheckedChange={handleSelectAllVariants}
                />
                <label htmlFor="select-all-variants" className="text-sm font-medium">
                  Select All ({variants.length} variants)
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-48 overflow-y-auto">
                {variants.map((variant) => {
                  const isSelected = selectedVariants.includes(variant.id);
                  
                  return (
                    <div key={variant.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <Checkbox
                        id={variant.id}
                        checked={isSelected}
                        onCheckedChange={(checked) => handleVariantToggle(variant.id, checked as boolean)}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{variant.name}</div>
                        <div className="text-xs text-muted-foreground">{variant.sku}</div>
                        {variant.sellingPrice && (
                          <div className="text-xs text-muted-foreground">
                            ${variant.sellingPrice}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedVariants.length > 0 && (
                <Badge variant="secondary">
                  {selectedVariants.length} variants selected
                </Badge>
              )}
            </CardContent>
          </Card>

          {/* Step 2: Date Range */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">2. Date Range & Days</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Date Range</Label>
                <DatePickerWithRange />
              </div>

              <div className="space-y-2">
                <Label>Days of Week</Label>
                <div className="flex gap-2">
                  {dayNames.map((day, index) => (
                    <div key={day} className="flex items-center space-x-2">
                      <Checkbox
                        id={`day-${index}`}
                        checked={selectedDays[index]}
                        onCheckedChange={() => handleDayToggle(index)}
                      />
                      <label htmlFor={`day-${index}`} className="text-sm">
                        {day}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Blackout Dates (Optional)</Label>
                <Input placeholder="Add specific dates to exclude..." />
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Allocation Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">3. Allocation Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Allotment Type</Label>
                  <Select value={allotmentType} onValueChange={(value: any) => setAllotmentType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="committed">Committed (Fixed Quantity)</SelectItem>
                      <SelectItem value="on_request">On Request (Requires Confirmation)</SelectItem>
                      <SelectItem value="freesale">Freesale (Unlimited)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {allotmentType === 'committed' && (
                  <div className="space-y-2">
                    <Label>Total Quantity</Label>
                    <Input
                      type="number"
                      value={totalQuantity}
                      onChange={(e) => setTotalQuantity(Number(e.target.value))}
                      min="1"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Release Days</Label>
                  <Input
                    type="number"
                    value={releaseDays}
                    onChange={(e) => setReleaseDays(Number(e.target.value))}
                    min="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Min Quantity</Label>
                  <Input
                    type="number"
                    value={minQuantity}
                    onChange={(e) => setMinQuantity(Number(e.target.value))}
                    min="1"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Max Quantity (Optional)</Label>
                  <Input
                    type="number"
                    value={maxQuantity || ''}
                    onChange={(e) => setMaxQuantity(e.target.value ? Number(e.target.value) : null)}
                    min="1"
                    placeholder="No limit"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Min Stay Nights</Label>
                  <Input
                    type="number"
                    value={minStayNights}
                    onChange={(e) => setMinStayNights(Number(e.target.value))}
                    min="1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="text-sm space-y-1">
                  <div>Selected Variants: <strong>{selectedVariants.length}</strong></div>
                  <div>Estimated Allocation Records: <strong>{calculateAllocations()}</strong></div>
                  <div>Allotment Type: <strong>{allotmentType.replace('_', ' ')}</strong></div>
                  {allotmentType === 'committed' && (
                    <div>Quantity per Record: <strong>{totalQuantity}</strong></div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={selectedVariants.length === 0}>
              Create Allocations
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
