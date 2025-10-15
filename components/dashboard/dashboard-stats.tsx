import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getBookingStats } from '@/lib/mock-data';
import { TrendingUp, TrendingDown, DollarSign, Users, Calendar, Package } from 'lucide-react';

export function DashboardStats() {
  const stats = getBookingStats();
  
  // Mock additional stats for now
  const additionalStats = {
    activeProducts: 8,
    activeSuppliers: 9,
    totalAvailability: 156,
    utilizationRate: 73.2
  };

  const statCards = [
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      change: '+12.5%',
      trend: 'up' as const,
      icon: DollarSign,
      description: 'vs last month'
    },
    {
      title: 'Confirmed Bookings',
      value: stats.confirmedBookings.toString(),
      change: '+8.2%',
      trend: 'up' as const,
      icon: Calendar,
      description: 'vs last month'
    },
    {
      title: 'Active Products',
      value: additionalStats.activeProducts.toString(),
      change: '+2',
      trend: 'up' as const,
      icon: Package,
      description: 'parent products'
    },
    {
      title: 'Average Margin',
      value: `${stats.averageMarginPercent.toFixed(1)}%`,
      change: '+1.2%',
      trend: 'up' as const,
      icon: TrendingUp,
      description: 'vs last month'
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {stat.trend === 'up' ? (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                {stat.change}
              </span>
              <span className="ml-1">{stat.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
