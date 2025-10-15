'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  getProductById, 
  getVariantsByParent, 
  mockProductVariants 
} from '@/lib/mock-data';
import { 
  Building, 
  Compass, 
  Car, 
  Ticket,
  MapPin,
  Star,
  Edit,
  MoreHorizontal,
  Settings,
  Calendar,
  Package,
  Plus,
  Eye,
  FileText
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { VariantList } from './variant-list';

interface ProductDetailProps {
  productId: string;
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const product = getProductById(productId);
  
  if (!product) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <p className="text-muted-foreground">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const variants = getVariantsByParent(productId);
  const activeVariants = variants.filter(v => v.status === 'active');

  const getProductIcon = (productType: string) => {
    switch (productType) {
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

  const getTypeColor = (productType: string) => {
    switch (productType) {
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

  const Icon = getProductIcon(product.productType);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div className="relative h-20 w-20 rounded-lg overflow-hidden bg-muted">
            <Image
              src={product.thumbnailUrl}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
              <Badge className={getStatusColor(product.status)}>
                {product.status}
              </Badge>
              <Badge className={getTypeColor(product.productType)}>
                <Icon className="mr-1 h-3 w-3" />
                {product.productType.replace('_', ' ')}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {product.location.city}, {product.location.country}
              </div>
              <div className="flex items-center gap-1">
                <Package className="h-4 w-4" />
                {variants.length} variants
              </div>
              {product.metadata.starRating && (
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {product.metadata.starRating} stars
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href={`/inventory/availability?product=${product.id}`}>
              <Calendar className="mr-2 h-4 w-4" />
              Availability
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/inventory/products/${product.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={`/inventory/products/${product.id}/variants`}>
                  <Settings className="mr-2 h-4 w-4" />
                  Manage Variants
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Calendar className="mr-2 h-4 w-4" />
                Bulk Availability
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                Duplicate Product
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                Archive Product
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="variants">Variants ({variants.length})</TabsTrigger>
          <TabsTrigger value="availability">Availability</TabsTrigger>
          <TabsTrigger value="contracts">Contracts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {product.description}
                </p>
              </CardContent>
            </Card>

            {/* Location & Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Location & Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium">Address</div>
                  <div className="text-sm text-muted-foreground">
                    {product.location.address}<br />
                    {product.location.city}, {product.location.state} {product.location.country}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium">Supplier</div>
                  <div className="text-sm text-muted-foreground">
                    {product.supplierName}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Metadata */}
          {product.metadata && (
            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {product.metadata.starRating && (
                    <div>
                      <div className="text-sm font-medium">Star Rating</div>
                      <div className="text-sm text-muted-foreground">
                        {product.metadata.starRating} stars
                      </div>
                    </div>
                  )}
                  {product.metadata.propertyType && (
                    <div>
                      <div className="text-sm font-medium">Property Type</div>
                      <div className="text-sm text-muted-foreground">
                        {product.metadata.propertyType}
                      </div>
                    </div>
                  )}
                  {product.metadata.checkInTime && (
                    <div>
                      <div className="text-sm font-medium">Check-in Time</div>
                      <div className="text-sm text-muted-foreground">
                        {product.metadata.checkInTime}
                      </div>
                    </div>
                  )}
                  {product.metadata.checkOutTime && (
                    <div>
                      <div className="text-sm font-medium">Check-out Time</div>
                      <div className="text-sm text-muted-foreground">
                        {product.metadata.checkOutTime}
                      </div>
                    </div>
                  )}
                  {product.metadata.meetingPoint && (
                    <div>
                      <div className="text-sm font-medium">Meeting Point</div>
                      <div className="text-sm text-muted-foreground">
                        {product.metadata.meetingPoint}
                      </div>
                    </div>
                  )}
                  {product.metadata.durationRange && (
                    <div>
                      <div className="text-sm font-medium">Duration</div>
                      <div className="text-sm text-muted-foreground">
                        {product.metadata.durationRange.min} - {product.metadata.durationRange.max} hours
                      </div>
                    </div>
                  )}
                </div>

                {product.metadata.amenities && (
                  <div className="mt-4">
                    <div className="text-sm font-medium mb-2">Amenities</div>
                    <div className="flex flex-wrap gap-2">
                      {product.metadata.amenities.map((amenity) => (
                        <Badge key={amenity} variant="secondary">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="variants">
          <VariantList productId={productId} variants={variants} />
        </TabsContent>

        <TabsContent value="availability">
          <Card>
            <CardHeader>
              <CardTitle>Availability Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Calendar className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Availability Management</h3>
                <p className="text-muted-foreground mb-4">
                  Manage availability for all variants of this product
                </p>
                <Button asChild>
                  <Link href={`/inventory/availability?product=${product.id}`}>
                    <Calendar className="mr-2 h-4 w-4" />
                    View Availability Calendar
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Contract Management</h3>
                <p className="text-muted-foreground mb-4">
                  View and manage contracts with {product.supplierName}
                </p>
                <Button asChild>
                  <Link href={`/suppliers/${product.supplierId}/contracts`}>
                    <Eye className="mr-2 h-4 w-4" />
                    View Contracts
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
