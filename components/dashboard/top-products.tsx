import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockProducts, mockProductVariants } from '@/lib/mock-data';
import { Building, Compass, Car, Ticket } from 'lucide-react';

export function TopProducts() {
  // Mock top products data based on bookings
  const topProducts = [
    {
      id: 'prod_hotel_001',
      name: 'Seaside Resort & Spa',
      type: 'hotel',
      bookings: 24,
      revenue: 16200,
      margin: 52.3
    },
    {
      id: 'prod_activity_001',
      name: 'Island Adventures Tours',
      type: 'activity_provider',
      bookings: 18,
      revenue: 1350,
      margin: 66.7
    },
    {
      id: 'prod_transfer_001',
      name: 'Airport Express Transfers',
      type: 'transfer_service',
      bookings: 12,
      revenue: 660,
      margin: 57.1
    },
    {
      id: 'prod_venue_001',
      name: 'Theater Show: Magic Nights',
      type: 'venue',
      bookings: 8,
      revenue: 408,
      margin: 84.4
    }
  ];

  const getProductIcon = (type: string) => {
    switch (type) {
      case 'hotel':
        return Building;
      case 'activity_provider':
        return Compass;
      case 'transfer_service':
        return Car;
      case 'venue':
        return Ticket;
      default:
        return Building;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hotel':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'activity_provider':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'transfer_service':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'venue':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performing Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topProducts.map((product, index) => {
            const Icon = getProductIcon(product.type);
            return (
              <div key={product.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <Badge className={getTypeColor(product.type)} variant="secondary">
                      {product.type.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">${product.revenue.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">
                    {product.bookings} bookings • {product.margin.toFixed(1)}% margin
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
