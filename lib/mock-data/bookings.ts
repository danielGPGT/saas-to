export interface Booking {
  id: string;
  bookingReference: string;
  tenantId: string;
  status: 'option' | 'confirmed' | 'cancelled';
  customer: {
    name: string;
    email: string;
    phone: string;
    address?: string;
  };
  items: BookingItem[];
  totalCost: number;
  totalSellingPrice: number;
  margin: number;
  marginPercent: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string; // For option bookings
  createdBy: string; // User who created the booking
  notes?: string;
}

export interface BookingItem {
  id: string;
  bookingId: string;
  // CRITICAL: Reference BOTH parent and variant
  parentProductId: string; // For context/display
  parentProductName: string;
  productVariantId: string; // The actual booked item
  variantName: string;
  allocationId: string;
  serviceDate: string;
  serviceEndDate?: string; // For multi-day bookings (accommodations)
  quantity: number;
  guestDetails?: {
    adults: number;
    children: number;
    childAges?: number[];
    specialRequests?: string;
  };
  unitCost: number;
  unitPrice: number;
  totalCost: number;
  totalPrice: number;
  margin: number;
  marginPercent: number;
  status: 'option' | 'confirmed' | 'cancelled';
  supplierConfirmation?: string;
  notes?: string;
}

export const mockBookings: Booking[] = [
  {
    id: 'booking_001',
    bookingReference: 'BK-2025-001',
    tenantId: 'tenant_123',
    status: 'confirmed',
    customer: {
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1-555-9876',
      address: '123 Main St, Miami, FL 33101'
    },
    items: [
      {
        id: 'item_001',
        bookingId: 'booking_001',
        parentProductId: 'prod_hotel_001',
        parentProductName: 'Seaside Resort & Spa',
        productVariantId: 'var_001',
        variantName: 'Deluxe Ocean View Room',
        allocationId: 'alloc_var_001_2025-03-15',
        serviceDate: '2025-03-15',
        serviceEndDate: '2025-03-18', // 3-night stay
        quantity: 1,
        guestDetails: {
          adults: 2,
          children: 0,
          specialRequests: 'High floor preferred, early check-in if possible'
        },
        unitCost: 150.00,
        unitPrice: 225.00,
        totalCost: 450.00, // 3 nights x $150
        totalPrice: 675.00, // 3 nights x $225
        margin: 225.00,
        marginPercent: 50.00,
        status: 'confirmed',
        supplierConfirmation: 'CONF-SRS-2025-XYZ',
        notes: 'Anniversary celebration'
      },
      {
        id: 'item_002',
        bookingId: 'booking_001',
        parentProductId: 'prod_activity_001',
        parentProductName: 'Island Adventures Tours',
        productVariantId: 'var_101',
        variantName: 'Snorkeling Tour - Morning Session',
        allocationId: 'alloc_var_101_2025-03-16',
        serviceDate: '2025-03-16',
        quantity: 2,
        guestDetails: {
          adults: 2,
          children: 0
        },
        unitCost: 45.00,
        unitPrice: 75.00,
        totalCost: 90.00, // 2 pax x $45
        totalPrice: 150.00, // 2 pax x $75
        margin: 60.00,
        marginPercent: 66.67,
        status: 'confirmed',
        supplierConfirmation: 'CONF-IAT-2025-ABC'
      }
    ],
    totalCost: 540.00,
    totalSellingPrice: 825.00,
    margin: 285.00,
    marginPercent: 52.73,
    currency: 'USD',
    createdAt: '2025-03-01T10:30:00Z',
    updatedAt: '2025-03-01T11:00:00Z',
    createdBy: 'user_001',
    notes: 'VIP customer, anniversary trip'
  },
  {
    id: 'booking_002',
    bookingReference: 'BK-2025-002',
    tenantId: 'tenant_123',
    status: 'option',
    customer: {
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1-555-5432',
      address: '456 Oak Ave, Miami, FL 33102'
    },
    items: [
      {
        id: 'item_003',
        bookingId: 'booking_002',
        parentProductId: 'prod_transfer_001',
        parentProductName: 'Airport Express Transfers',
        productVariantId: 'var_301',
        variantName: 'Private Sedan (1-3 passengers)',
        allocationId: 'alloc_var_301_2025-03-20',
        serviceDate: '2025-03-20',
        quantity: 1,
        guestDetails: {
          adults: 2,
          children: 1,
          childAges: [5],
          specialRequests: 'Child seat required'
        },
        unitCost: 35.00,
        unitPrice: 55.00,
        totalCost: 35.00,
        totalPrice: 55.00,
        margin: 20.00,
        marginPercent: 57.14,
        status: 'option'
      }
    ],
    totalCost: 35.00,
    totalSellingPrice: 55.00,
    margin: 20.00,
    marginPercent: 57.14,
    currency: 'USD',
    expiresAt: '2025-03-14T16:00:00Z', // Option expires in 30 minutes
    createdAt: '2025-03-14T15:30:00Z',
    updatedAt: '2025-03-14T15:30:00Z',
    createdBy: 'user_002'
  },
  {
    id: 'booking_003',
    bookingReference: 'BK-2025-003',
    tenantId: 'tenant_123',
    status: 'confirmed',
    customer: {
      name: 'Michael Rodriguez',
      email: 'm.rodriguez@email.com',
      phone: '+1-555-7890',
      address: '789 Pine St, Key West, FL 33040'
    },
    items: [
      {
        id: 'item_004',
        bookingId: 'booking_003',
        parentProductId: 'prod_hotel_002',
        parentProductName: 'Beachfront Paradise Hotel',
        productVariantId: 'var_004',
        variantName: 'Ocean View Room',
        allocationId: 'alloc_var_004_2025-03-22',
        serviceDate: '2025-03-22',
        serviceEndDate: '2025-03-25', // 3-night stay
        quantity: 2, // 2 rooms
        guestDetails: {
          adults: 4,
          children: 2,
          childAges: [8, 12],
          specialRequests: 'Adjoining rooms preferred'
        },
        unitCost: 120.00,
        unitPrice: 180.00,
        totalCost: 720.00, // 2 rooms x 3 nights x $120
        totalPrice: 1080.00, // 2 rooms x 3 nights x $180
        margin: 360.00,
        marginPercent: 50.00,
        status: 'confirmed',
        supplierConfirmation: 'CONF-BPH-2025-DEF'
      },
      {
        id: 'item_005',
        bookingId: 'booking_003',
        parentProductId: 'prod_activity_001',
        parentProductName: 'Island Adventures Tours',
        productVariantId: 'var_103',
        variantName: 'Sunset Kayaking Tour',
        allocationId: 'alloc_var_103_2025-03-23',
        serviceDate: '2025-03-23',
        quantity: 4, // 2 adults + 2 children
        guestDetails: {
          adults: 2,
          children: 2,
          childAges: [8, 12]
        },
        unitCost: 35.00,
        unitPrice: 55.00,
        totalCost: 140.00, // 4 pax x $35
        totalPrice: 220.00, // 4 pax x $55
        margin: 80.00,
        marginPercent: 57.14,
        status: 'confirmed',
        supplierConfirmation: 'CONF-IAT-2025-GHI'
      }
    ],
    totalCost: 860.00,
    totalSellingPrice: 1300.00,
    margin: 440.00,
    marginPercent: 51.16,
    currency: 'USD',
    createdAt: '2025-03-05T14:20:00Z',
    updatedAt: '2025-03-05T15:45:00Z',
    createdBy: 'user_001',
    notes: 'Family vacation package'
  },
  {
    id: 'booking_004',
    bookingReference: 'BK-2025-004',
    tenantId: 'tenant_123',
    status: 'confirmed',
    customer: {
      name: 'Emily Chen',
      email: 'emily.chen@email.com',
      phone: '+1-555-2468',
      address: '321 Elm St, Miami, FL 33103'
    },
    items: [
      {
        id: 'item_006',
        bookingId: 'booking_004',
        parentProductId: 'prod_activity_002',
        parentProductName: 'Sunset Sailing Charters',
        productVariantId: 'var_201',
        variantName: 'Private Sunset Sail (2 hours)',
        allocationId: 'alloc_var_201_2025-03-18',
        serviceDate: '2025-03-18',
        quantity: 1, // 1 charter
        guestDetails: {
          adults: 6,
          children: 0,
          specialRequests: 'Champagne service, vegetarian appetizers'
        },
        unitCost: 300.00,
        unitPrice: 450.00,
        totalCost: 300.00,
        totalPrice: 450.00,
        margin: 150.00,
        marginPercent: 50.00,
        status: 'confirmed',
        supplierConfirmation: 'CONF-SSC-2025-JKL'
      },
      {
        id: 'item_007',
        bookingId: 'booking_004',
        parentProductId: 'prod_venue_001',
        parentProductName: 'Theater Show: Magic Nights',
        productVariantId: 'var_501',
        variantName: 'VIP Seating',
        allocationId: 'alloc_var_501_2025-03-19',
        serviceDate: '2025-03-19',
        quantity: 6, // 6 tickets
        guestDetails: {
          adults: 6,
          children: 0
        },
        unitCost: 45.00,
        unitPrice: 85.00,
        totalCost: 270.00, // 6 tickets x $45
        totalPrice: 510.00, // 6 tickets x $85
        margin: 240.00,
        marginPercent: 88.89,
        status: 'confirmed',
        supplierConfirmation: 'CONF-TSMN-2025-MNO'
      }
    ],
    totalCost: 570.00,
    totalSellingPrice: 960.00,
    margin: 390.00,
    marginPercent: 68.42,
    currency: 'USD',
    createdAt: '2025-03-08T09:15:00Z',
    updatedAt: '2025-03-08T09:45:00Z',
    createdBy: 'user_003',
    notes: 'Corporate event for executives'
  },
  {
    id: 'booking_005',
    bookingReference: 'BK-2025-005',
    tenantId: 'tenant_123',
    status: 'cancelled',
    customer: {
      name: 'David Wilson',
      email: 'd.wilson@email.com',
      phone: '+1-555-1357',
      address: '654 Maple Dr, Miami, FL 33104'
    },
    items: [
      {
        id: 'item_008',
        bookingId: 'booking_005',
        parentProductId: 'prod_transfer_002',
        parentProductName: 'Luxury Car Service',
        productVariantId: 'var_401',
        variantName: 'Luxury Sedan',
        allocationId: 'alloc_var_401_2025-03-10',
        serviceDate: '2025-03-10',
        quantity: 1,
        guestDetails: {
          adults: 2,
          children: 0,
          specialRequests: 'Airport pickup with name sign'
        },
        unitCost: 80.00,
        unitPrice: 120.00,
        totalCost: 80.00,
        totalPrice: 120.00,
        margin: 40.00,
        marginPercent: 50.00,
        status: 'cancelled',
        notes: 'Customer cancelled due to flight change'
      }
    ],
    totalCost: 80.00,
    totalSellingPrice: 120.00,
    margin: 40.00,
    marginPercent: 50.00,
    currency: 'USD',
    createdAt: '2025-03-07T16:30:00Z',
    updatedAt: '2025-03-09T10:20:00Z',
    createdBy: 'user_002',
    notes: 'Cancelled by customer - flight change'
  },
  {
    id: 'booking_006',
    bookingReference: 'BK-2025-006',
    tenantId: 'tenant_123',
    status: 'option',
    customer: {
      name: 'Lisa Thompson',
      email: 'lisa.t@email.com',
      phone: '+1-555-9753',
      address: '987 Cedar Ln, Key West, FL 33041'
    },
    items: [
      {
        id: 'item_009',
        bookingId: 'booking_006',
        parentProductId: 'prod_hotel_001',
        parentProductName: 'Seaside Resort & Spa',
        productVariantId: 'var_003',
        variantName: 'Presidential Suite',
        allocationId: 'alloc_var_003_2025-03-28',
        serviceDate: '2025-03-28',
        serviceEndDate: '2025-03-31', // 3-night stay
        quantity: 1,
        guestDetails: {
          adults: 2,
          children: 0,
          specialRequests: 'Honeymoon package, rose petals, champagne'
        },
        unitCost: 400.00,
        unitPrice: 650.00,
        totalCost: 1200.00, // 3 nights x $400
        totalPrice: 1950.00, // 3 nights x $650
        margin: 750.00,
        marginPercent: 62.50,
        status: 'option'
      },
      {
        id: 'item_010',
        bookingId: 'booking_006',
        parentProductId: 'prod_venue_002',
        parentProductName: 'Concert Hall: Jazz Nights',
        productVariantId: 'var_601',
        variantName: 'Premium Seating',
        allocationId: 'alloc_var_601_2025-03-29',
        serviceDate: '2025-03-29',
        quantity: 2, // 2 tickets
        guestDetails: {
          adults: 2,
          children: 0
        },
        unitCost: 35.00,
        unitPrice: 65.00,
        totalCost: 70.00, // 2 tickets x $35
        totalPrice: 130.00, // 2 tickets x $65
        margin: 60.00,
        marginPercent: 85.71,
        status: 'option'
      }
    ],
    totalCost: 1270.00,
    totalSellingPrice: 2080.00,
    margin: 810.00,
    marginPercent: 63.78,
    currency: 'USD',
    expiresAt: '2025-03-21T18:00:00Z', // Option expires in 2 hours
    createdAt: '2025-03-19T18:00:00Z',
    updatedAt: '2025-03-19T18:00:00Z',
    createdBy: 'user_001',
    notes: 'Honeymoon celebration - VIP customer'
  }
];

// Helper functions
export function getBookingById(id: string): Booking | undefined {
  return mockBookings.find(booking => booking.id === id);
}

export function getBookingByReference(reference: string): Booking | undefined {
  return mockBookings.find(booking => booking.bookingReference === reference);
}

export function getBookingsByStatus(status: Booking['status']): Booking[] {
  return mockBookings.filter(booking => booking.status === status);
}

export function getBookingsByCustomer(email: string): Booking[] {
  return mockBookings.filter(booking => booking.customer.email === email);
}

export function getBookingsByDateRange(startDate: string, endDate: string): Booking[] {
  return mockBookings.filter(booking => {
    // Check if any booking item falls within the date range
    return booking.items.some(item => {
      const serviceDate = new Date(item.serviceDate);
      const serviceEndDate = item.serviceEndDate ? new Date(item.serviceEndDate) : serviceDate;
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      return (serviceDate >= start && serviceDate <= end) ||
             (serviceEndDate >= start && serviceEndDate <= end) ||
             (serviceDate <= start && serviceEndDate >= end);
    });
  });
}

export function getBookingsByVariant(variantId: string): Booking[] {
  return mockBookings.filter(booking => 
    booking.items.some(item => item.productVariantId === variantId)
  );
}

export function getBookingsByParentProduct(parentProductId: string): Booking[] {
  return mockBookings.filter(booking => 
    booking.items.some(item => item.parentProductId === parentProductId)
  );
}

export function searchBookings(query: string): Booking[] {
  const lowercaseQuery = query.toLowerCase();
  return mockBookings.filter(booking => 
    booking.bookingReference.toLowerCase().includes(lowercaseQuery) ||
    booking.customer.name.toLowerCase().includes(lowercaseQuery) ||
    booking.customer.email.toLowerCase().includes(lowercaseQuery) ||
    booking.items.some(item => 
      item.parentProductName.toLowerCase().includes(lowercaseQuery) ||
      item.variantName.toLowerCase().includes(lowercaseQuery)
    )
  );
}

// Calculate booking statistics
export function getBookingStats(): {
  totalBookings: number;
  confirmedBookings: number;
  optionBookings: number;
  cancelledBookings: number;
  totalRevenue: number;
  totalMargin: number;
  averageMarginPercent: number;
} {
  const totalBookings = mockBookings.length;
  const confirmedBookings = mockBookings.filter(b => b.status === 'confirmed').length;
  const optionBookings = mockBookings.filter(b => b.status === 'option').length;
  const cancelledBookings = mockBookings.filter(b => b.status === 'cancelled').length;
  
  const totalRevenue = mockBookings
    .filter(b => b.status === 'confirmed')
    .reduce((sum, booking) => sum + booking.totalSellingPrice, 0);
  
  const totalMargin = mockBookings
    .filter(b => b.status === 'confirmed')
    .reduce((sum, booking) => sum + booking.margin, 0);
  
  const averageMarginPercent = confirmedBookings > 0 
    ? mockBookings
        .filter(b => b.status === 'confirmed')
        .reduce((sum, booking) => sum + booking.marginPercent, 0) / confirmedBookings
    : 0;
  
  return {
    totalBookings,
    confirmedBookings,
    optionBookings,
    cancelledBookings,
    totalRevenue,
    totalMargin,
    averageMarginPercent
  };
}
