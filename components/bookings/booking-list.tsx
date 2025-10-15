'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockBookings, searchBookings } from '@/lib/mock-data';
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Eye,
  Check,
  X,
  Clock,
  Mail,
  Phone,
  Edit
} from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

export function BookingList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Filter bookings
  const filteredBookings = mockBookings.filter(booking => {
    const matchesSearch = searchTerm === '' || 
      booking.bookingReference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return Check;
      case 'option':
        return Clock;
      case 'cancelled':
        return X;
      default:
        return Clock;
    }
  };

  const formatBookingItems = (items: any[]) => {
    if (items.length === 1) {
      return `${items[0].parentProductName} - ${items[0].variantName}`;
    }
    return `${items.length} items across ${new Set(items.map(i => i.parentProductName)).size} products`;
  };

  const getExpiryTime = (expiresAt?: string) => {
    if (!expiresAt) return null;
    
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diffMinutes = Math.floor((expiry.getTime() - now.getTime()) / (1000 * 60));
    
    if (diffMinutes <= 0) return 'Expired';
    if (diffMinutes < 60) return `${diffMinutes}m`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    return `${diffHours}h`;
  };

  return (
    <div className="space-y-4">
      {/* Filters and Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search bookings, customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-80 pl-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="option">Option</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button asChild>
          <Link href="/bookings/new">
            <Plus className="mr-2 h-4 w-4" />
            New Booking
          </Link>
        </Button>
      </div>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>Bookings ({filteredBookings.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Service Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Margin</TableHead>
                <TableHead className="w-[70px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking) => {
                const StatusIcon = getStatusIcon(booking.status);
                const expiryTime = getExpiryTime(booking.expiresAt);
                
                return (
                  <TableRow 
                    key={booking.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => window.location.href = `/bookings/${booking.id}`}
                  >
                    <TableCell>
                      <div>
                        <div className="font-medium">{booking.bookingReference}</div>
                        <div className="text-sm text-muted-foreground">
                          {format(new Date(booking.createdAt), 'MMM d, yyyy')}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{booking.customer.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {booking.customer.email}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatBookingItems(booking.items)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {booking.items.length > 0 && (
                          <>
                            {format(new Date(booking.items[0].serviceDate), 'MMM d, yyyy')}
                            {booking.items[0].serviceEndDate && (
                              <div className="text-muted-foreground">
                                to {format(new Date(booking.items[0].serviceEndDate), 'MMM d, yyyy')}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(booking.status)}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {booking.status}
                        </Badge>
                        {expiryTime && booking.status === 'option' && (
                          <Badge variant="outline" className="text-xs">
                            {expiryTime}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">
                          ${booking.totalSellingPrice.toLocaleString()}
                        </div>
                        <div className="text-muted-foreground">
                          Cost: ${booking.totalCost.toLocaleString()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">
                          {booking.marginPercent.toFixed(1)}%
                        </div>
                        <div className="text-muted-foreground">
                          ${booking.margin.toLocaleString()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem asChild>
                            <Link href={`/bookings/${booking.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/bookings/${booking.id}/edit`}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Booking
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="mr-2 h-4 w-4" />
                            Send Confirmation
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {booking.status === 'option' && (
                            <DropdownMenuItem>
                              <Check className="mr-2 h-4 w-4" />
                              Confirm Booking
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem className="text-red-600">
                            <X className="mr-2 h-4 w-4" />
                            Cancel Booking
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
