'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';

// Mock revenue data for the last 7 days
const revenueData = [
  { date: '2025-03-08', revenue: 2400, bookings: 8 },
  { date: '2025-03-09', revenue: 1398, bookings: 5 },
  { date: '2025-03-10', revenue: 9800, bookings: 12 },
  { date: '2025-03-11', revenue: 3908, bookings: 6 },
  { date: '2025-03-12', revenue: 4800, bookings: 9 },
  { date: '2025-03-13', revenue: 3800, bookings: 7 },
  { date: '2025-03-14', revenue: 4300, bookings: 8 },
];

export function RevenueChart() {
  const totalRevenue = revenueData.reduce((sum, day) => sum + day.revenue, 0);
  const averageRevenue = Math.round(totalRevenue / revenueData.length);
  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));
  const minRevenue = Math.min(...revenueData.map(d => d.revenue));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Revenue Trend
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Revenue Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">${totalRevenue.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">${averageRevenue.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Daily Average</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">${maxRevenue.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Peak Day</div>
            </div>
          </div>

          {/* Simple Bar Chart */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Daily Revenue</h4>
            <div className="space-y-2">
              {revenueData.slice(-5).map((day, index) => {
                const percentage = (day.revenue / maxRevenue) * 100;
                const date = new Date(day.date);
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-16 text-xs text-muted-foreground">
                      {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <div className="w-16 text-xs font-medium text-right">
                          ${day.revenue.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}