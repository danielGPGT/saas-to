'use client';

import { cn } from '@/lib/utils';
import { InventoryAllocation } from '@/lib/mock-data';

interface AvailabilityStatus {
  status: 'available' | 'limited' | 'soldout' | 'blocked' | 'onrequest';
  color: string;
  label: string;
}

interface AvailabilityCellProps {
  availability: InventoryAllocation | undefined;
  status: AvailabilityStatus | null;
  onClick: () => void;
}

export function AvailabilityCell({ availability, status, onClick }: AvailabilityCellProps) {
  if (!availability || !status) {
    return (
      <button
        onClick={onClick}
        className="w-full h-8 rounded border-2 border-dashed border-muted-foreground/20 hover:border-muted-foreground/40 transition-colors"
      >
        <span className="text-xs text-muted-foreground">-</span>
      </button>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500 hover:bg-green-600';
      case 'limited':
        return 'bg-amber-500 hover:bg-amber-600';
      case 'soldout':
        return 'bg-red-500 hover:bg-red-600';
      case 'onrequest':
        return 'bg-blue-500 hover:bg-blue-600';
      case 'blocked':
        return 'bg-gray-500 hover:bg-gray-600';
      default:
        return 'bg-gray-300 hover:bg-gray-400';
    }
  };

  const getTextColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'text-white';
      case 'limited':
        return 'text-white';
      case 'soldout':
        return 'text-white';
      case 'onrequest':
        return 'text-white';
      case 'blocked':
        return 'text-white';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full h-8 rounded transition-all duration-200 cursor-pointer group relative",
        getStatusColor(status.status),
        "hover:scale-105 hover:shadow-md"
      )}
      title={`${status.label} - ${availability.availableQuantity} available`}
    >
      <div className="flex flex-col items-center justify-center h-full">
        <span className={cn("text-xs font-medium", getTextColor(status.status))}>
          {availability.availableQuantity}
        </span>
        {availability.availableQuantity > 0 && availability.availableQuantity < 10 && (
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full opacity-80"></div>
        )}
      </div>
      
      {/* Tooltip on hover */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
        <div className="font-medium">{status.label}</div>
        <div>Available: {availability.availableQuantity}</div>
        {availability.totalQuantity && (
          <div>Total: {availability.totalQuantity}</div>
        )}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
      </div>
    </button>
  );
}
