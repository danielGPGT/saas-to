export interface InventoryAllocation {
  id: string;
  tenantId: string;
  productVariantId: string; // References the VARIANT, not parent
  variantName: string; // For display
  parentProductName: string; // For display context
  contractId: string;
  allocationDate: string; // ISO date string YYYY-MM-DD
  allotmentType: 'committed' | 'on_request' | 'freesale';
  totalQuantity: number | null; // null for freesale
  reservedQuantity: number; // Held in option bookings
  bookedQuantity: number; // Confirmed bookings
  blockedQuantity: number; // Manually blocked
  availableQuantity: number; // Calculated: total - reserved - booked - blocked
  releaseDays: number; // Days before service date when allocation releases
  autoRelease: boolean;
  minQuantity: number;
  maxQuantity: number | null;
  minStayNights: number; // For accommodations
  status: 'active' | 'suspended' | 'expired';
  createdAt: string;
  updatedAt: string;
}

// Generate availability data for the next 90 days for all variants
const generateAvailabilityData = (): InventoryAllocation[] => {
  const allocations: InventoryAllocation[] = [];
  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(endDate.getDate() + 90);

  // Variant configurations for availability
  const variantConfigs = [
    // Seaside Resort & Spa variants
    {
      variantId: 'var_001', // Deluxe Ocean View Room
      variantName: 'Deluxe Ocean View Room',
      parentProductName: 'Seaside Resort & Spa',
      contractId: 'contract_001',
      allotmentType: 'committed' as const,
      totalQuantity: 20,
      releaseDays: 7,
      minQuantity: 1,
      maxQuantity: 5,
      minStayNights: 1,
    },
    {
      variantId: 'var_002', // Standard Room
      variantName: 'Standard Room',
      parentProductName: 'Seaside Resort & Spa',
      contractId: 'contract_001',
      allotmentType: 'committed' as const,
      totalQuantity: 30,
      releaseDays: 7,
      minQuantity: 1,
      maxQuantity: 3,
      minStayNights: 1,
    },
    {
      variantId: 'var_003', // Presidential Suite
      variantName: 'Presidential Suite',
      parentProductName: 'Seaside Resort & Spa',
      contractId: 'contract_001',
      allotmentType: 'committed' as const,
      totalQuantity: 5,
      releaseDays: 14,
      minQuantity: 1,
      maxQuantity: 2,
      minStayNights: 2,
    },
    
    // Beachfront Paradise Hotel variants
    {
      variantId: 'var_004', // Ocean View Room
      variantName: 'Ocean View Room',
      parentProductName: 'Beachfront Paradise Hotel',
      contractId: 'contract_002',
      allotmentType: 'committed' as const,
      totalQuantity: 25,
      releaseDays: 5,
      minQuantity: 1,
      maxQuantity: 4,
      minStayNights: 1,
    },
    {
      variantId: 'var_005', // Garden View Room
      variantName: 'Garden View Room',
      parentProductName: 'Beachfront Paradise Hotel',
      contractId: 'contract_002',
      allotmentType: 'committed' as const,
      totalQuantity: 35,
      releaseDays: 5,
      minQuantity: 1,
      maxQuantity: 4,
      minStayNights: 1,
    },
    
    // Island Adventures Tours variants
    {
      variantId: 'var_101', // Snorkeling Tour - Morning
      variantName: 'Snorkeling Tour - Morning Session',
      parentProductName: 'Island Adventures Tours',
      contractId: 'contract_003',
      allotmentType: 'freesale' as const,
      totalQuantity: null,
      releaseDays: 1,
      minQuantity: 4,
      maxQuantity: 20,
      minStayNights: 1,
    },
    {
      variantId: 'var_102', // Scuba Diving - Full Day
      variantName: 'Scuba Diving - Full Day',
      parentProductName: 'Island Adventures Tours',
      contractId: 'contract_003',
      allotmentType: 'on_request' as const,
      totalQuantity: 8,
      releaseDays: 2,
      minQuantity: 2,
      maxQuantity: 8,
      minStayNights: 1,
    },
    {
      variantId: 'var_103', // Sunset Kayaking Tour
      variantName: 'Sunset Kayaking Tour',
      parentProductName: 'Island Adventures Tours',
      contractId: 'contract_003',
      allotmentType: 'freesale' as const,
      totalQuantity: null,
      releaseDays: 1,
      minQuantity: 2,
      maxQuantity: 12,
      minStayNights: 1,
    },
    
    // Sunset Sailing Charters variants
    {
      variantId: 'var_201', // Private Sunset Sail
      variantName: 'Private Sunset Sail (2 hours)',
      parentProductName: 'Sunset Sailing Charters',
      contractId: 'contract_004',
      allotmentType: 'committed' as const,
      totalQuantity: 3,
      releaseDays: 3,
      minQuantity: 2,
      maxQuantity: 6,
      minStayNights: 1,
    },
    {
      variantId: 'var_202', // Group Sunset Sail
      variantName: 'Group Sunset Sail (3 hours)',
      parentProductName: 'Sunset Sailing Charters',
      contractId: 'contract_004',
      allotmentType: 'committed' as const,
      totalQuantity: 2,
      releaseDays: 2,
      minQuantity: 1,
      maxQuantity: 12,
      minStayNights: 1,
    },
    
    // Airport Express Transfers variants
    {
      variantId: 'var_301', // Private Sedan
      variantName: 'Private Sedan (1-3 passengers)',
      parentProductName: 'Airport Express Transfers',
      contractId: 'contract_005',
      allotmentType: 'on_request' as const,
      totalQuantity: 10,
      releaseDays: 2,
      minQuantity: 1,
      maxQuantity: 1,
      minStayNights: 1,
    },
    {
      variantId: 'var_302', // Private Van
      variantName: 'Private Van (4-8 passengers)',
      parentProductName: 'Airport Express Transfers',
      contractId: 'contract_005',
      allotmentType: 'on_request' as const,
      totalQuantity: 5,
      releaseDays: 2,
      minQuantity: 1,
      maxQuantity: 1,
      minStayNights: 1,
    },
    {
      variantId: 'var_303', // Shared Shuttle
      variantName: 'Shared Shuttle',
      parentProductName: 'Airport Express Transfers',
      contractId: 'contract_005',
      allotmentType: 'committed' as const,
      totalQuantity: 15,
      releaseDays: 1,
      minQuantity: 1,
      maxQuantity: 12,
      minStayNights: 1,
    },
    
    // Luxury Car Service variants
    {
      variantId: 'var_401', // Luxury Sedan
      variantName: 'Luxury Sedan',
      parentProductName: 'Luxury Car Service',
      contractId: 'contract_006',
      allotmentType: 'committed' as const,
      totalQuantity: 8,
      releaseDays: 3,
      minQuantity: 1,
      maxQuantity: 4,
      minStayNights: 1,
    },
    {
      variantId: 'var_402', // Luxury SUV
      variantName: 'Luxury SUV',
      parentProductName: 'Luxury Car Service',
      contractId: 'contract_006',
      allotmentType: 'committed' as const,
      totalQuantity: 4,
      releaseDays: 3,
      minQuantity: 1,
      maxQuantity: 6,
      minStayNights: 1,
    },
    
    // Theater Show: Magic Nights variants
    {
      variantId: 'var_501', // VIP Seating
      variantName: 'VIP Seating',
      parentProductName: 'Theater Show: Magic Nights',
      contractId: 'contract_007',
      allotmentType: 'committed' as const,
      totalQuantity: 20,
      releaseDays: 1,
      minQuantity: 1,
      maxQuantity: 4,
      minStayNights: 1,
    },
    {
      variantId: 'var_502', // Standard Seating
      variantName: 'Standard Seating',
      parentProductName: 'Theater Show: Magic Nights',
      contractId: 'contract_007',
      allotmentType: 'committed' as const,
      totalQuantity: 150,
      releaseDays: 1,
      minQuantity: 1,
      maxQuantity: 8,
      minStayNights: 1,
    },
    {
      variantId: 'var_503', // Balcony Seating
      variantName: 'Balcony Seating',
      parentProductName: 'Theater Show: Magic Nights',
      contractId: 'contract_007',
      allotmentType: 'committed' as const,
      totalQuantity: 80,
      releaseDays: 1,
      minQuantity: 1,
      maxQuantity: 6,
      minStayNights: 1,
    },
    
    // Concert Hall: Jazz Nights variants
    {
      variantId: 'var_601', // Premium Seating
      variantName: 'Premium Seating',
      parentProductName: 'Concert Hall: Jazz Nights',
      contractId: 'contract_008',
      allotmentType: 'committed' as const,
      totalQuantity: 40,
      releaseDays: 1,
      minQuantity: 1,
      maxQuantity: 4,
      minStayNights: 1,
    },
    {
      variantId: 'var_602', // General Admission
      variantName: 'General Admission',
      parentProductName: 'Concert Hall: Jazz Nights',
      contractId: 'contract_008',
      allotmentType: 'committed' as const,
      totalQuantity: 100,
      releaseDays: 1,
      minQuantity: 1,
      maxQuantity: 8,
      minStayNights: 1,
    }
  ];

  // Generate allocations for each variant and date
  for (const config of variantConfigs) {
    const currentDate = new Date(today);
    
    while (currentDate <= endDate) {
      const dateStr = currentDate.toISOString().split('T')[0];
      
      // Simulate realistic booking patterns
      let bookedQuantity = 0;
      let reservedQuantity = 0;
      let blockedQuantity = 0;
      
      if (config.totalQuantity) {
        // For committed allocations, simulate some bookings
        const utilizationRate = Math.random() * 0.8; // 0-80% utilization
        const dayOfWeek = currentDate.getDay();
        
        // Higher utilization on weekends for hotels and activities
        const weekendMultiplier = (dayOfWeek === 5 || dayOfWeek === 6) ? 1.5 : 1;
        const adjustedUtilization = Math.min(utilizationRate * weekendMultiplier, 0.9);
        
        bookedQuantity = Math.floor(config.totalQuantity * adjustedUtilization * 0.7);
        reservedQuantity = Math.floor(config.totalQuantity * adjustedUtilization * 0.2);
        
        // Randomly block some inventory
        if (Math.random() < 0.05) { // 5% chance of blocking
          blockedQuantity = Math.floor(Math.random() * 3) + 1;
        }
      }
      
      const availableQuantity = config.totalQuantity 
        ? Math.max(0, config.totalQuantity - bookedQuantity - reservedQuantity - blockedQuantity)
        : 999999; // Freesale
      
      allocations.push({
        id: `alloc_${config.variantId}_${dateStr}`,
        tenantId: 'tenant_123',
        productVariantId: config.variantId,
        variantName: config.variantName,
        parentProductName: config.parentProductName,
        contractId: config.contractId,
        allocationDate: dateStr,
        allotmentType: config.allotmentType,
        totalQuantity: config.totalQuantity,
        reservedQuantity,
        bookedQuantity,
        blockedQuantity,
        availableQuantity,
        releaseDays: config.releaseDays,
        autoRelease: true,
        minQuantity: config.minQuantity,
        maxQuantity: config.maxQuantity,
        minStayNights: config.minStayNights,
        status: 'active',
        createdAt: '2025-01-01T00:00:00Z',
        updatedAt: new Date().toISOString()
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
  }
  
  return allocations;
};

export const mockAvailability: InventoryAllocation[] = generateAvailabilityData();

// Helper functions for availability operations
export function getAvailabilityCalendar(
  variantId: string,
  startDate: string,
  endDate: string
): InventoryAllocation[] {
  return mockAvailability.filter(
    alloc => 
      alloc.productVariantId === variantId &&
      alloc.allocationDate >= startDate &&
      alloc.allocationDate <= endDate
  );
}

export function checkAvailability(
  variantId: string,
  date: string,
  quantity: number
): {
  available: boolean;
  reason?: string;
  allocation?: InventoryAllocation;
  message?: string;
} {
  const allocation = mockAvailability.find(
    a => a.productVariantId === variantId && a.allocationDate === date
  );
  
  if (!allocation) {
    return {
      available: false,
      reason: 'NO_ALLOCATION',
      message: 'No availability allocation found for this date'
    };
  }
  
  if (allocation.status !== 'active') {
    return {
      available: false,
      reason: 'INACTIVE',
      allocation,
      message: 'This date is not available for booking'
    };
  }
  
  // Check release period
  const daysUntil = Math.floor(
    (new Date(date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );
  if (daysUntil < allocation.releaseDays) {
    return {
      available: false,
      reason: 'WITHIN_RELEASE_PERIOD',
      allocation,
      message: `Bookings must be made at least ${allocation.releaseDays} days in advance`
    };
  }
  
  if (allocation.availableQuantity < quantity) {
    return {
      available: false,
      reason: 'INSUFFICIENT_QUANTITY',
      allocation,
      message: `Only ${allocation.availableQuantity} units available`
    };
  }
  
  if (quantity < allocation.minQuantity || 
      (allocation.maxQuantity && quantity > allocation.maxQuantity)) {
    return {
      available: false,
      reason: 'QUANTITY_CONSTRAINTS',
      allocation,
      message: `Quantity must be between ${allocation.minQuantity} and ${allocation.maxQuantity || '∞'}`
    };
  }
  
  return {
    available: true,
    allocation,
    message: `${allocation.availableQuantity} units available`
  };
}

// Get availability status color for UI
export function getAvailabilityStatus(allocation: InventoryAllocation): {
  status: 'available' | 'limited' | 'soldout' | 'blocked' | 'onrequest';
  color: string;
  label: string;
} {
  if (allocation.allotmentType === 'on_request') {
    return { status: 'onrequest', color: 'blue', label: 'On Request' };
  }
  
  if (allocation.blockedQuantity > 0 && allocation.availableQuantity === 0) {
    return { status: 'blocked', color: 'gray', label: 'Blocked' };
  }
  
  if (allocation.availableQuantity === 0) {
    return { status: 'soldout', color: 'red', label: 'Sold Out' };
  }
  
  if (allocation.allotmentType === 'freesale') {
    return { status: 'available', color: 'green', label: 'Available' };
  }
  
  const utilizationPercent = allocation.totalQuantity 
    ? ((allocation.totalQuantity - allocation.availableQuantity) / allocation.totalQuantity) * 100
    : 0;
  
  if (utilizationPercent >= 90) {
    return { status: 'limited', color: 'amber', label: 'Limited' };
  }
  
  if (utilizationPercent >= 50) {
    return { status: 'limited', color: 'yellow', label: 'Available' };
  }
  
  return { status: 'available', color: 'green', label: 'Available' };
}

// Get availability summary for a variant across date range
export function getAvailabilitySummary(
  variantId: string,
  startDate: string,
  endDate: string
): {
  totalDays: number;
  availableDays: number;
  limitedDays: number;
  soldOutDays: number;
  onRequestDays: number;
  blockedDays: number;
  averageUtilization: number;
} {
  const allocations = getAvailabilityCalendar(variantId, startDate, endDate);
  
  let availableDays = 0;
  let limitedDays = 0;
  let soldOutDays = 0;
  let onRequestDays = 0;
  let blockedDays = 0;
  let totalUtilization = 0;
  
  allocations.forEach(allocation => {
    const status = getAvailabilityStatus(allocation);
    
    switch (status.status) {
      case 'available':
        availableDays++;
        break;
      case 'limited':
        limitedDays++;
        break;
      case 'soldout':
        soldOutDays++;
        break;
      case 'onrequest':
        onRequestDays++;
        break;
      case 'blocked':
        blockedDays++;
        break;
    }
    
    if (allocation.totalQuantity) {
      const utilization = ((allocation.totalQuantity - allocation.availableQuantity) / allocation.totalQuantity) * 100;
      totalUtilization += utilization;
    }
  });
  
  return {
    totalDays: allocations.length,
    availableDays,
    limitedDays,
    soldOutDays,
    onRequestDays,
    blockedDays,
    averageUtilization: allocations.length > 0 ? totalUtilization / allocations.length : 0
  };
}
