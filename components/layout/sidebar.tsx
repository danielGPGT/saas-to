'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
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
  ChevronLeft,
  ChevronRight,
  Home,
  Plus,
  Calculator,
  FileCheck
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: Home
  },
  {
    title: 'Inventory',
    href: '/inventory',
    icon: Package,
    children: [
      {
        title: 'Products',
        href: '/inventory/products',
        icon: Building
      },
      {
        title: 'Availability',
        href: '/inventory/availability',
        icon: Calendar
      },
      {
        title: 'Categories',
        href: '/inventory/categories',
        icon: Package
      }
    ]
  },
  {
    title: 'Suppliers',
    href: '/suppliers',
    icon: Users
  },
  {
    title: 'Contracts',
    href: '/contracts',
    icon: FileCheck
  },
  {
    title: 'Pricing',
    href: '/pricing',
    icon: FileText,
    children: [
      {
        title: 'Rules',
        href: '/pricing/rules',
        icon: FileText
      },
      {
        title: 'Analysis',
        href: '/pricing/analysis',
        icon: BarChart3
      },
      {
        title: 'Calculator',
        href: '/pricing/calculator',
        icon: Calculator
      }
    ]
  },
  {
    title: 'Bookings',
    href: '/bookings',
    icon: Ticket
  },
  {
    title: 'Analytics',
    href: '/analytics',
    icon: BarChart3
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings
  }
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const NavLink = ({ item, isChild = false }: { item: NavItem; isChild?: boolean }) => {
    const isActive = pathname === item.href;
    
    return (
      <Link href={item.href}>
        <Button
          variant={isActive ? 'secondary' : 'ghost'}
          className={cn(
            'w-full justify-start gap-2',
            isChild && 'ml-6 h-8',
            isCollapsed && 'px-2'
          )}
        >
          <item.icon className="h-4 w-4 shrink-0" />
          {!isCollapsed && <span>{item.title}</span>}
        </Button>
      </Link>
    );
  };

  return (
    <div className={cn(
      'flex h-full w-64 flex-col border-r bg-card transition-all duration-300',
      isCollapsed && 'w-16'
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        {!isCollapsed && (
          <h2 className="text-lg font-semibold">Tour Operator</h2>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-1">
          {navigation.map((item) => (
            <div key={item.href}>
              <NavLink item={item} />
              {item.children && !isCollapsed && (
                <div className="ml-2 space-y-1">
                  {item.children.map((child) => (
                    <NavLink key={child.href} item={child} isChild />
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Quick Actions */}
      {!isCollapsed && (
        <div className="border-t p-4">
          <div className="space-y-2">
            <Button className="w-full justify-start gap-2" size="sm">
              <Plus className="h-4 w-4" />
              New Booking
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2" size="sm">
              <Plus className="h-4 w-4" />
              New Product
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
