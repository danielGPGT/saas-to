'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
import { ProductVariant } from '@/lib/mock-data';
import { 
  Plus, 
  MoreHorizontal, 
  Edit,
  Copy,
  Trash2,
  Eye,
  Calendar,
  DollarSign,
  Users,
  Clock,
  Package
} from 'lucide-react';
import Link from 'next/link';

interface VariantListProps {
  productId: string;
  variants: ProductVariant[];
}

export function VariantList({ productId, variants }: VariantListProps) {
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'status'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Sort variants
  const sortedVariants = [...variants].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortBy) {
      case 'name':
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
        break;
      case 'price':
        aValue = a.sellingPrice || 0;
        bValue = b.sellingPrice || 0;
        break;
      case 'status':
        aValue = a.status;
        bValue = b.status;
        break;
      default:
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
    }

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'inactive':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getVariantTypeIcon = (variantType: string) => {
    switch (variantType) {
      case 'room_type':
        return Package;
      case 'tour_time':
        return Clock;
      case 'vehicle_type':
        return Users;
      case 'ticket_type':
        return Package;
      default:
        return Package;
    }
  };

  const formatCapacity = (variant: ProductVariant) => {
    if (variant.capacity.maxOccupancy) {
      return `${variant.capacity.minOccupancy || 1}-${variant.capacity.maxOccupancy} guests`;
    }
    if (variant.capacity.maxParticipants) {
      return `${variant.capacity.minParticipants || 1}-${variant.capacity.maxParticipants} participants`;
    }
    if (variant.capacity.passengerCapacity) {
      return `${variant.capacity.passengerCapacity} passengers`;
    }
    if (variant.capacity.seatCount) {
      return `${variant.capacity.seatCount} seats`;
    }
    return 'N/A';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Product Variants ({variants.length})</CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Bulk Availability
          </Button>
          <Button size="sm" asChild>
            <Link href={`/inventory/products/${productId}/variants/new`}>
              <Plus className="mr-2 h-4 w-4" />
              Add Variant
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Variant</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Pricing</TableHead>
              <TableHead>Margin</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[70px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedVariants.map((variant) => {
              const Icon = getVariantTypeIcon(variant.variantType);
              const marginPercent = variant.marginPercent || 0;
              
              return (
                <TableRow key={variant.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-medium">{variant.name}</div>
                        <div className="text-sm text-muted-foreground">
                          SKU: {variant.sku}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {variant.variantType.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {formatCapacity(variant)}
                      {variant.metadata.durationHours && (
                        <div className="text-muted-foreground">
                          {variant.metadata.durationHours}h duration
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="font-medium">
                        ${variant.sellingPrice?.toLocaleString() || 'N/A'}
                      </div>
                      <div className="text-muted-foreground">
                        Cost: ${variant.baseCost?.toLocaleString() || 'N/A'}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="font-medium">
                        {marginPercent.toFixed(1)}%
                      </div>
                      <div className="text-muted-foreground">
                        ${variant.margin?.toLocaleString() || 'N/A'}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(variant.status)}>
                      {variant.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                          <Link href={`/inventory/products/${productId}/variants/${variant.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/inventory/products/${productId}/variants/${variant.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Variant
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/inventory/availability?variant=${variant.id}`}>
                            <Calendar className="mr-2 h-4 w-4" />
                            Set Availability
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Copy className="mr-2 h-4 w-4" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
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
  );
}
