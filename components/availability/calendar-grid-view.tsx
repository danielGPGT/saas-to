'use client';

import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getAvailabilityCalendar, getAvailabilityStatus } from '@/lib/mock-data';
import { AvailabilityCell } from './availability-cell';

interface CalendarGridViewProps {
  variantIds: string[];
}

export function CalendarGridView({ variantIds }: CalendarGridViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfMonth(subMonths(currentDate, 1));
  const calendarEnd = endOfMonth(addMonths(currentDate, 1));
  
  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd
  });

  const monthDays = calendarDays.filter(day => isSameMonth(day, currentDate));

  const handleCellClick = (variantId: string, date: string) => {
    // TODO: Open detail panel or navigate to detail view
    console.log('Cell clicked:', variantId, date);
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            Calendar View
            <Badge variant="secondary">{variantIds.length} variants</Badge>
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="text-lg font-semibold min-w-[200px] text-center">
              {format(currentDate, 'MMMM yyyy')}
            </div>
            <Button variant="outline" size="sm" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Day headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}
            
            {/* Calendar cells */}
            {monthDays.map((day, index) => {
              const dateStr = format(day, 'yyyy-MM-dd');
              const isToday = isSameDay(day, new Date());
              const isPast = day < new Date();
              
              return (
                <div key={index} className="min-h-[100px] border border-border rounded-lg p-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${isToday ? 'text-primary font-bold' : ''}`}>
                      {format(day, 'd')}
                    </span>
                    {isPast && (
                      <span className="text-xs text-muted-foreground">Past</span>
                    )}
                  </div>
                  
                  {/* Variant availability cells */}
                  <div className="space-y-1">
                    {variantIds.map(variantId => {
                      const availability = getAvailabilityCalendar(variantId, dateStr, dateStr)[0];
                      const status = availability ? getAvailabilityStatus(availability) : null;
                      
                      return (
                        <div key={variantId} className="flex items-center gap-1">
                          <AvailabilityCell
                            availability={availability}
                            status={status}
                            onClick={() => handleCellClick(variantId, dateStr)}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 text-sm pt-4 border-t">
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
        </div>
      </CardContent>
    </Card>
  );
}
