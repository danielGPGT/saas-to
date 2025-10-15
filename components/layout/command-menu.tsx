'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import {
  Building,
  Compass,
  Car,
  Ticket,
  Calendar,
  Package,
  Users,
  FileText,
  BarChart3,
  Settings,
  Home,
  Search,
  Plus
} from 'lucide-react';
import { mockProducts, mockProductVariants, searchProducts, searchVariants } from '@/lib/mock-data';

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const router = useRouter();
  const [search, setSearch] = useState('');

  // Navigation items
  const navigationItems = [
    {
      title: 'Dashboard',
      href: '/',
      icon: Home,
      description: 'View dashboard and analytics'
    },
    {
      title: 'Products',
      href: '/inventory/products',
      icon: Package,
      description: 'Manage parent products and variants'
    },
    {
      title: 'Availability',
      href: '/inventory/availability',
      icon: Calendar,
      description: 'Manage inventory availability'
    },
    {
      title: 'Bookings',
      href: '/bookings',
      icon: Ticket,
      description: 'View and manage bookings'
    },
    {
      title: 'Suppliers',
      href: '/suppliers',
      icon: Users,
      description: 'Manage suppliers and contracts'
    },
    {
      title: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      description: 'View performance analytics'
    },
    {
      title: 'Settings',
      href: '/settings',
      icon: Settings,
      description: 'Configure system settings'
    }
  ];

  // Quick actions
  const quickActions = [
    {
      title: 'New Booking',
      href: '/bookings/new',
      icon: Plus,
      description: 'Create a new booking'
    },
    {
      title: 'New Product',
      href: '/inventory/products/new',
      icon: Plus,
      description: 'Add a new parent product'
    },
    {
      title: 'Bulk Availability',
      href: '/inventory/availability?bulk=true',
      icon: Calendar,
      description: 'Set availability in bulk'
    }
  ];

  // Get search results
  const productResults = search ? searchProducts(search) : [];
  const variantResults = search ? searchVariants(search) : [];

  // Keyboard shortcuts
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  const runCommand = (command: () => unknown) => {
    command();
    onOpenChange(false);
  };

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
        return Package;
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput 
        placeholder="Search products, variants, or navigate..." 
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        {/* Navigation */}
        {!search && (
          <CommandGroup heading="Navigation">
            {navigationItems.map((item) => (
              <CommandItem
                key={item.href}
                value={item.title}
                onSelect={() => runCommand(() => router.push(item.href))}
              >
                <item.icon className="mr-2 h-4 w-4" />
                <div className="flex flex-col">
                  <span>{item.title}</span>
                  <span className="text-xs text-muted-foreground">{item.description}</span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {/* Quick Actions */}
        {!search && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Quick Actions">
              {quickActions.map((action) => (
                <CommandItem
                  key={action.href}
                  value={action.title}
                  onSelect={() => runCommand(() => router.push(action.href))}
                >
                  <action.icon className="mr-2 h-4 w-4" />
                  <div className="flex flex-col">
                    <span>{action.title}</span>
                    <span className="text-xs text-muted-foreground">{action.description}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {/* Search Results */}
        {search && (
          <>
            {/* Parent Products */}
            {productResults.length > 0 && (
              <CommandGroup heading="Parent Products">
                {productResults.slice(0, 5).map((product) => {
                  const Icon = getProductIcon(product.productType);
                  return (
                    <CommandItem
                      key={product.id}
                      value={product.name}
                      onSelect={() => runCommand(() => router.push(`/inventory/products/${product.id}`))}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      <div className="flex flex-col">
                        <span>{product.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {product.location.city}, {product.location.country} • {product.categoryName}
                        </span>
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            )}

            {/* Product Variants */}
            {variantResults.length > 0 && (
              <CommandGroup heading="Product Variants">
                {variantResults.slice(0, 5).map((variant) => {
                  const Icon = getProductIcon('variant');
                  return (
                    <CommandItem
                      key={variant.id}
                      value={variant.name}
                      onSelect={() => runCommand(() => router.push(`/inventory/products/${variant.parentProductId}`))}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      <div className="flex flex-col">
                        <span>{variant.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {variant.parentProductName} • {variant.sku}
                        </span>
                      </div>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            )}

            {/* Navigation Results */}
            <CommandGroup heading="Navigation">
              {navigationItems
                .filter(item => 
                  item.title.toLowerCase().includes(search.toLowerCase()) ||
                  item.description.toLowerCase().includes(search.toLowerCase())
                )
                .map((item) => (
                  <CommandItem
                    key={item.href}
                    value={item.title}
                    onSelect={() => runCommand(() => router.push(item.href))}
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    <div className="flex flex-col">
                      <span>{item.title}</span>
                      <span className="text-xs text-muted-foreground">{item.description}</span>
                    </div>
                  </CommandItem>
                ))}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  );
}
