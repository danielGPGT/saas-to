export interface Product {
  id: string;
  tenantId: string;
  name: string; // e.g., "Seaside Resort & Spa", "Island Adventures Tours"
  slug: string;
  description: string;
  categoryId: string;
  categoryName: string;
  productType: 'hotel' | 'activity_provider' | 'transfer_service' | 'venue' | 'package';
  location: {
    address: string;
    city: string;
    state?: string;
    country: string;
    coordinates?: { lat: number; lng: number };
    region?: string;
  };
  images: string[];
  thumbnailUrl: string;
  supplierId: string;
  supplierName: string;
  metadata: {
    // For hotels
    starRating?: number;
    propertyType?: string;
    amenities?: string[];
    checkInTime?: string;
    checkOutTime?: string;
    policies?: Record<string, string>;
    
    // For activities
    providerInfo?: {
      yearsInBusiness: number;
      certifications: string[];
      languages: string[];
    };
    meetingPoint?: string;
    durationRange?: { min: number; max: number };
    difficultyLevels?: string[];
    
    // For transfers
    serviceArea?: string[];
    vehicleTypes?: string[];
    coverageZones?: string[];
  };
  status: 'active' | 'inactive' | 'draft';
  createdAt: string;
  updatedAt: string;
}

export const mockProducts: Product[] = [
  {
    id: 'prod_hotel_001',
    tenantId: 'tenant_123',
    name: 'Seaside Resort & Spa',
    slug: 'seaside-resort-spa',
    description: '5-star luxury beachfront resort with world-class amenities and stunning ocean views',
    categoryId: 'cat_accommodation',
    categoryName: 'Accommodation',
    productType: 'hotel',
    location: {
      address: '123 Ocean Drive',
      city: 'Miami Beach',
      state: 'FL',
      country: 'USA',
      coordinates: { lat: 25.7907, lng: -80.1300 },
      region: 'South Florida'
    },
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b'
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    supplierId: 'sup_001',
    supplierName: 'Luxury Hotels Group',
    metadata: {
      starRating: 5,
      propertyType: 'Resort',
      amenities: ['Pool', 'Spa', 'Restaurant', 'Beach Access', 'Gym', 'WiFi', 'Parking'],
      checkInTime: '15:00',
      checkOutTime: '11:00',
      policies: {
        cancellation: 'Free cancellation up to 48 hours before check-in',
        children: 'Children of all ages welcome',
        pets: 'Pets not allowed'
      }
    },
    status: 'active',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  {
    id: 'prod_hotel_002',
    tenantId: 'tenant_123',
    name: 'Beachfront Paradise Hotel',
    slug: 'beachfront-paradise-hotel',
    description: 'Modern beachfront hotel with contemporary design and panoramic ocean views',
    categoryId: 'cat_accommodation',
    categoryName: 'Accommodation',
    productType: 'hotel',
    location: {
      address: '456 Ocean Boulevard',
      city: 'Key West',
      state: 'FL',
      country: 'USA',
      coordinates: { lat: 24.5551, lng: -81.7800 },
      region: 'Florida Keys'
    },
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d'
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400',
    supplierId: 'sup_001',
    supplierName: 'Luxury Hotels Group',
    metadata: {
      starRating: 4,
      propertyType: 'Hotel',
      amenities: ['Pool', 'Restaurant', 'Beach Access', 'WiFi', 'Parking', 'Bar'],
      checkInTime: '15:00',
      checkOutTime: '11:00',
      policies: {
        cancellation: 'Free cancellation up to 24 hours before check-in',
        children: 'Children welcome',
        pets: 'Pets allowed with fee'
      }
    },
    status: 'active',
    createdAt: '2025-01-16T09:00:00Z',
    updatedAt: '2025-01-16T09:00:00Z'
  },
  {
    id: 'prod_activity_001',
    tenantId: 'tenant_123',
    name: 'Island Adventures Tours',
    slug: 'island-adventures-tours',
    description: 'Premier water sports and adventure activities provider with 15 years of experience',
    categoryId: 'cat_activities',
    categoryName: 'Activities',
    productType: 'activity_provider',
    location: {
      address: 'Marina Bay, Pier 7',
      city: 'Key West',
      state: 'FL',
      country: 'USA',
      coordinates: { lat: 24.5551, lng: -81.7800 }
    },
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5'
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400',
    supplierId: 'sup_002',
    supplierName: 'Adventure Specialists Inc',
    metadata: {
      providerInfo: {
        yearsInBusiness: 15,
        certifications: ['PADI 5-Star', 'Coast Guard Licensed'],
        languages: ['English', 'Spanish']
      },
      meetingPoint: 'Marina Bay Dock 7',
      durationRange: { min: 2, max: 8 },
      difficultyLevels: ['Easy', 'Moderate', 'Challenging']
    },
    status: 'active',
    createdAt: '2025-01-20T09:00:00Z',
    updatedAt: '2025-01-20T09:00:00Z'
  },
  {
    id: 'prod_activity_002',
    tenantId: 'tenant_123',
    name: 'Sunset Sailing Charters',
    slug: 'sunset-sailing-charters',
    description: 'Luxury sailing experiences with professional crew and premium amenities',
    categoryId: 'cat_activities',
    categoryName: 'Activities',
    productType: 'activity_provider',
    location: {
      address: 'Harbor Marina, Slip 15',
      city: 'Miami Beach',
      state: 'FL',
      country: 'USA',
      coordinates: { lat: 25.7907, lng: -80.1300 }
    },
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5'
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400',
    supplierId: 'sup_002',
    supplierName: 'Adventure Specialists Inc',
    metadata: {
      providerInfo: {
        yearsInBusiness: 8,
        certifications: ['US Coast Guard Licensed', 'ASA Certified'],
        languages: ['English', 'French']
      },
      meetingPoint: 'Harbor Marina, Slip 15',
      durationRange: { min: 2, max: 4 },
      difficultyLevels: ['Easy']
    },
    status: 'active',
    createdAt: '2025-01-22T08:00:00Z',
    updatedAt: '2025-01-22T08:00:00Z'
  },
  {
    id: 'prod_transfer_001',
    tenantId: 'tenant_123',
    name: 'Airport Express Transfers',
    slug: 'airport-express-transfers',
    description: 'Professional airport transfer service with modern fleet and experienced drivers',
    categoryId: 'cat_transfers',
    categoryName: 'Transportation',
    productType: 'transfer_service',
    location: {
      address: 'Miami International Airport',
      city: 'Miami',
      state: 'FL',
      country: 'USA'
    },
    images: [],
    thumbnailUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400',
    supplierId: 'sup_003',
    supplierName: 'Premium Transport Co',
    metadata: {
      serviceArea: ['Miami-Dade County', 'Broward County'],
      vehicleTypes: ['Sedan', 'SUV', 'Van', 'Luxury'],
      coverageZones: ['Airport', 'Hotels', 'Cruise Port', 'City Center']
    },
    status: 'active',
    createdAt: '2025-01-25T08:00:00Z',
    updatedAt: '2025-01-25T08:00:00Z'
  },
  {
    id: 'prod_transfer_002',
    tenantId: 'tenant_123',
    name: 'Luxury Car Service',
    slug: 'luxury-car-service',
    description: 'Premium luxury vehicle service for VIP transfers and special occasions',
    categoryId: 'cat_transfers',
    categoryName: 'Transportation',
    productType: 'transfer_service',
    location: {
      address: 'Downtown Miami',
      city: 'Miami',
      state: 'FL',
      country: 'USA'
    },
    images: [],
    thumbnailUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400',
    supplierId: 'sup_003',
    supplierName: 'Premium Transport Co',
    metadata: {
      serviceArea: ['Miami-Dade County', 'Broward County', 'Palm Beach County'],
      vehicleTypes: ['Luxury Sedan', 'Luxury SUV', 'Limousine'],
      coverageZones: ['Airport', 'Hotels', 'Events', 'Business Districts']
    },
    status: 'active',
    createdAt: '2025-01-26T10:00:00Z',
    updatedAt: '2025-01-26T10:00:00Z'
  },
  {
    id: 'prod_venue_001',
    tenantId: 'tenant_123',
    name: 'Theater Show: Magic Nights',
    slug: 'theater-show-magic-nights',
    description: 'World-class magic show featuring international performers and spectacular illusions',
    categoryId: 'cat_events',
    categoryName: 'Events',
    productType: 'venue',
    location: {
      address: '789 Theater District',
      city: 'Miami',
      state: 'FL',
      country: 'USA',
      coordinates: { lat: 25.7617, lng: -80.1918 }
    },
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d'
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    supplierId: 'sup_004',
    supplierName: 'Entertainment Group LLC',
    metadata: {
      meetingPoint: 'Miami Theater - Main Entrance',
      durationRange: { min: 2, max: 2 },
      difficultyLevels: ['Easy']
    },
    status: 'active',
    createdAt: '2025-01-28T11:00:00Z',
    updatedAt: '2025-01-28T11:00:00Z'
  },
  {
    id: 'prod_venue_002',
    tenantId: 'tenant_123',
    name: 'Concert Hall: Jazz Nights',
    slug: 'concert-hall-jazz-nights',
    description: 'Intimate jazz performances in a historic concert hall with world-renowned artists',
    categoryId: 'cat_events',
    categoryName: 'Events',
    productType: 'venue',
    location: {
      address: '456 Music Avenue',
      city: 'Key West',
      state: 'FL',
      country: 'USA',
      coordinates: { lat: 24.5551, lng: -81.7800 }
    },
    images: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f'
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    supplierId: 'sup_004',
    supplierName: 'Entertainment Group LLC',
    metadata: {
      meetingPoint: 'Key West Concert Hall - Box Office',
      durationRange: { min: 2, max: 3 },
      difficultyLevels: ['Easy']
    },
    status: 'active',
    createdAt: '2025-01-30T14:00:00Z',
    updatedAt: '2025-01-30T14:00:00Z'
  }
];

// Helper functions
export function getProductById(id: string): Product | undefined {
  return mockProducts.find(product => product.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return mockProducts.filter(product => product.categoryId === categoryId);
}

export function getProductsBySupplier(supplierId: string): Product[] {
  return mockProducts.filter(product => product.supplierId === supplierId);
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return mockProducts.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.location.city.toLowerCase().includes(lowercaseQuery) ||
    product.location.country.toLowerCase().includes(lowercaseQuery)
  );
}
