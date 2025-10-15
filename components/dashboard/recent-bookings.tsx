import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockBookings } from '@/lib/mock-data';
import { format } from 'date-fns';
import { ExternalLink, Eye } from 'lucide-react';
import Link from 'next/link';

export function RecentBookings() {
  const recentBookings = mockBookings.slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'option':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Bookings</CardTitle>
        <Button variant="outline" size="sm" asChild>
          <Link href="/bookings">
            View All
            <ExternalLink className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentBookings.map((booking) => (
            <div key={booking.id} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{booking.bookingReference}</span>
                  <Badge className={getStatusColor(booking.status)}>
                    {booking.status}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  {booking.customer.name} • {booking.items.length} item(s)
                </div>
                <div className="text-xs text-muted-foreground">
                  {format(new Date(booking.createdAt), 'MMM d, yyyy • h:mm a')}
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium">${booking.totalSellingPrice.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">
                  {booking.marginPercent.toFixed(1)}% margin
                </div>
              </div>
              <Button variant="ghost" size="icon" asChild>
                <Link href={`/bookings/${booking.id}`}>
                  <Eye className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
