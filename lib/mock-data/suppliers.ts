export interface Supplier {
  id: string;
  tenantId: string;
  name: string;
  slug: string;
  contactInfo: {
    email: string;
    phone: string;
    address: string;
    website?: string;
    contactPerson?: string;
  };
  paymentTerms: {
    method: 'bank_transfer' | 'credit_card' | 'paypal' | 'check';
    currency: string;
    terms?: string;
    netDays?: number;
  };
  rating: number;
  status: 'active' | 'inactive' | 'suspended';
  activeContracts: number;
  totalProducts: number;
  performanceScore: number;
  metadata: {
    establishedYear?: number;
    specialties?: string[];
    certifications?: string[];
    languages?: string[];
    serviceAreas?: string[];
    notes?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export const mockSuppliers: Supplier[] = [
  {
    id: 'sup_001',
    tenantId: 'tenant_123',
    name: 'Luxury Hotels Group',
    slug: 'luxury-hotels-group',
    contactInfo: {
      email: 'contracts@luxuryhotelsgroup.com',
      phone: '+1-555-0123',
      address: '123 Business Ave, Miami, FL 33131',
      website: 'https://luxuryhotelsgroup.com',
      contactPerson: 'Maria Rodriguez'
    },
    paymentTerms: {
      method: 'bank_transfer',
      currency: 'USD',
      terms: 'Net 30',
      netDays: 30
    },
    rating: 4.8,
    status: 'active',
    activeContracts: 3,
    totalProducts: 45,
    performanceScore: 96,
    metadata: {
      establishedYear: 2010,
      specialties: ['Luxury Hotels', 'Resorts', 'Spa Services'],
      certifications: ['AAA Five Diamond', 'Forbes Travel Guide'],
      languages: ['English', 'Spanish', 'French'],
      serviceAreas: ['Miami-Dade County', 'Broward County', 'Monroe County'],
      notes: 'Premium hotel group with excellent service standards'
    },
    createdAt: '2024-06-15T09:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  {
    id: 'sup_002',
    tenantId: 'tenant_123',
    name: 'Adventure Specialists Inc',
    slug: 'adventure-specialists-inc',
    contactInfo: {
      email: 'booking@adventurespec.com',
      phone: '+1-555-0456',
      address: '456 Marina Blvd, Key West, FL 33040',
      website: 'https://adventurespec.com',
      contactPerson: 'Captain James Wilson'
    },
    paymentTerms: {
      method: 'bank_transfer',
      currency: 'USD',
      terms: 'Net 15',
      netDays: 15
    },
    rating: 4.9,
    status: 'active',
    activeContracts: 2,
    totalProducts: 12,
    performanceScore: 98,
    metadata: {
      establishedYear: 2008,
      specialties: ['Water Sports', 'Scuba Diving', 'Snorkeling', 'Kayaking'],
      certifications: ['PADI 5-Star', 'Coast Guard Licensed', 'First Aid Certified'],
      languages: ['English', 'Spanish'],
      serviceAreas: ['Florida Keys', 'Key West', 'Dry Tortugas'],
      notes: 'Highly experienced team with excellent safety record'
    },
    createdAt: '2024-08-20T09:00:00Z',
    updatedAt: '2025-01-20T09:00:00Z'
  },
  {
    id: 'sup_003',
    tenantId: 'tenant_123',
    name: 'Premium Transport Co',
    slug: 'premium-transport-co',
    contactInfo: {
      email: 'reservations@premiumtransport.com',
      phone: '+1-555-0789',
      address: 'Miami International Airport, Miami, FL 33142',
      website: 'https://premiumtransport.com',
      contactPerson: 'Robert Chen'
    },
    paymentTerms: {
      method: 'credit_card',
      currency: 'USD',
      terms: 'Immediate',
      netDays: 0
    },
    rating: 4.7,
    status: 'active',
    activeContracts: 1,
    totalProducts: 8,
    performanceScore: 94,
    metadata: {
      establishedYear: 2015,
      specialties: ['Airport Transfers', 'Corporate Transportation', 'Luxury Vehicles'],
      certifications: ['Commercial License', 'Insurance Certified'],
      languages: ['English', 'Spanish', 'French'],
      serviceAreas: ['Miami-Dade County', 'Broward County', 'Palm Beach County'],
      notes: 'Reliable service with modern fleet'
    },
    createdAt: '2024-10-05T08:00:00Z',
    updatedAt: '2025-01-25T08:00:00Z'
  },
  {
    id: 'sup_004',
    tenantId: 'tenant_123',
    name: 'Entertainment Group LLC',
    slug: 'entertainment-group-llc',
    contactInfo: {
      email: 'bookings@entertainmentgroup.com',
      phone: '+1-555-1111',
      address: '789 Theater District, Miami, FL 33101',
      website: 'https://entertainmentgroup.com',
      contactPerson: 'Jennifer Martinez'
    },
    paymentTerms: {
      method: 'bank_transfer',
      currency: 'USD',
      terms: 'Net 21',
      netDays: 21
    },
    rating: 4.6,
    status: 'active',
    activeContracts: 2,
    totalProducts: 15,
    performanceScore: 92,
    metadata: {
      establishedYear: 2012,
      specialties: ['Live Shows', 'Concerts', 'Theater', 'Entertainment'],
      certifications: ['Union Certified', 'Event Production Licensed'],
      languages: ['English', 'Spanish'],
      serviceAreas: ['Miami-Dade County', 'Broward County'],
      notes: 'Professional entertainment provider with excellent venues'
    },
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2025-01-28T11:00:00Z'
  },
  {
    id: 'sup_005',
    tenantId: 'tenant_123',
    name: 'Tropical Tours & Travel',
    slug: 'tropical-tours-travel',
    contactInfo: {
      email: 'info@tropicaltours.com',
      phone: '+1-555-2222',
      address: '321 Ocean Drive, Key West, FL 33040',
      website: 'https://tropicaltours.com',
      contactPerson: 'Carlos Mendez'
    },
    paymentTerms: {
      method: 'bank_transfer',
      currency: 'USD',
      terms: 'Net 30',
      netDays: 30
    },
    rating: 4.5,
    status: 'active',
    activeContracts: 1,
    totalProducts: 20,
    performanceScore: 89,
    metadata: {
      establishedYear: 2005,
      specialties: ['Island Tours', 'Eco Tours', 'Cultural Tours', 'Food Tours'],
      certifications: ['Tour Guide Licensed', 'Eco-Tourism Certified'],
      languages: ['English', 'Spanish', 'Portuguese'],
      serviceAreas: ['Florida Keys', 'Key West', 'Marathon'],
      notes: 'Local expertise with focus on sustainable tourism'
    },
    createdAt: '2024-09-15T14:00:00Z',
    updatedAt: '2025-01-10T16:30:00Z'
  },
  {
    id: 'sup_006',
    tenantId: 'tenant_123',
    name: 'Ocean Adventures Charter',
    slug: 'ocean-adventures-charter',
    contactInfo: {
      email: 'charters@oceanadventures.com',
      phone: '+1-555-3333',
      address: 'Marina Bay, Slip 12, Key West, FL 33040',
      website: 'https://oceanadventures.com',
      contactPerson: 'Captain Mike Johnson'
    },
    paymentTerms: {
      method: 'credit_card',
      currency: 'USD',
      terms: 'Net 7',
      netDays: 7
    },
    rating: 4.9,
    status: 'active',
    activeContracts: 1,
    totalProducts: 6,
    performanceScore: 97,
    metadata: {
      establishedYear: 2018,
      specialties: ['Private Charters', 'Fishing Charters', 'Sunset Cruises'],
      certifications: ['US Coast Guard Licensed', 'Captain License'],
      languages: ['English'],
      serviceAreas: ['Florida Keys', 'Dry Tortugas'],
      notes: 'Premium charter service with luxury yachts'
    },
    createdAt: '2024-11-10T11:00:00Z',
    updatedAt: '2025-01-22T08:00:00Z'
  },
  {
    id: 'sup_007',
    tenantId: 'tenant_123',
    name: 'Miami Beach Resorts',
    slug: 'miami-beach-resorts',
    contactInfo: {
      email: 'sales@miamibeachresorts.com',
      phone: '+1-555-4444',
      address: '555 Collins Avenue, Miami Beach, FL 33139',
      website: 'https://miamibeachresorts.com',
      contactPerson: 'Amanda Thompson'
    },
    paymentTerms: {
      method: 'bank_transfer',
      currency: 'USD',
      terms: 'Net 30',
      netDays: 30
    },
    rating: 4.4,
    status: 'active',
    activeContracts: 2,
    totalProducts: 25,
    performanceScore: 87,
    metadata: {
      establishedYear: 2003,
      specialties: ['Beachfront Hotels', 'Resorts', 'Conference Facilities'],
      certifications: ['AAA Four Diamond', 'Green Hotel Certified'],
      languages: ['English', 'Spanish', 'Portuguese'],
      serviceAreas: ['Miami Beach', 'South Beach'],
      notes: 'Mid-range beachfront properties with good value'
    },
    createdAt: '2024-07-20T13:00:00Z',
    updatedAt: '2025-01-18T12:00:00Z'
  },
  {
    id: 'sup_008',
    tenantId: 'tenant_123',
    name: 'Island Hopper Express',
    slug: 'island-hopper-express',
    contactInfo: {
      email: 'bookings@islandhopper.com',
      phone: '+1-555-5555',
      address: 'Marathon Airport, Marathon, FL 33051',
      website: 'https://islandhopper.com',
      contactPerson: 'Pilot Sarah Davis'
    },
    paymentTerms: {
      method: 'credit_card',
      currency: 'USD',
      terms: 'Immediate',
      netDays: 0
    },
    rating: 4.8,
    status: 'active',
    activeContracts: 1,
    totalProducts: 4,
    performanceScore: 95,
    metadata: {
      establishedYear: 2016,
      specialties: ['Island Hopping', 'Scenic Flights', 'Air Tours'],
      certifications: ['FAA Licensed', 'Commercial Pilot License'],
      languages: ['English'],
      serviceAreas: ['Florida Keys', 'Bahamas'],
      notes: 'Unique aerial experiences with professional pilots'
    },
    createdAt: '2024-10-30T15:00:00Z',
    updatedAt: '2025-01-25T09:30:00Z'
  },
  {
    id: 'sup_009',
    tenantId: 'tenant_123',
    name: 'Coral Reef Dive Center',
    slug: 'coral-reef-dive-center',
    contactInfo: {
      email: 'diving@coralreef.com',
      phone: '+1-555-6666',
      address: '888 Duval Street, Key West, FL 33040',
      website: 'https://coralreef.com',
      contactPerson: 'Dive Master Tom Wilson'
    },
    paymentTerms: {
      method: 'bank_transfer',
      currency: 'USD',
      terms: 'Net 15',
      netDays: 15
    },
    rating: 4.7,
    status: 'active',
    activeContracts: 1,
    totalProducts: 10,
    performanceScore: 93,
    metadata: {
      establishedYear: 2007,
      specialties: ['Scuba Diving', 'Snorkeling', 'Dive Training', 'Equipment Rental'],
      certifications: ['PADI 5-Star', 'NAUI Certified', 'DAN Insurance'],
      languages: ['English', 'Spanish'],
      serviceAreas: ['Florida Keys', 'Dry Tortugas', 'Key Largo'],
      notes: 'Professional dive center with excellent safety record'
    },
    createdAt: '2024-08-05T10:00:00Z',
    updatedAt: '2025-01-20T14:15:00Z'
  },
  {
    id: 'sup_010',
    tenantId: 'tenant_123',
    name: 'Sunset Cruises International',
    slug: 'sunset-cruises-international',
    contactInfo: {
      email: 'cruises@sunsetinternational.com',
      phone: '+1-555-7777',
      address: 'Harbor Walk, Key West, FL 33040',
      website: 'https://sunsetinternational.com',
      contactPerson: 'Captain Lisa Brown'
    },
    paymentTerms: {
      method: 'bank_transfer',
      currency: 'USD',
      terms: 'Net 21',
      netDays: 21
    },
    rating: 4.6,
    status: 'suspended',
    activeContracts: 0,
    totalProducts: 8,
    performanceScore: 78,
    metadata: {
      establishedYear: 2011,
      specialties: ['Sunset Cruises', 'Dinner Cruises', 'Party Boats'],
      certifications: ['US Coast Guard Licensed', 'Food Service Licensed'],
      languages: ['English', 'Spanish'],
      serviceAreas: ['Key West', 'Marathon'],
      notes: 'Currently suspended due to maintenance issues'
    },
    createdAt: '2024-06-30T16:00:00Z',
    updatedAt: '2025-01-05T11:20:00Z'
  }
];

// Helper functions
export function getSupplierById(id: string): Supplier | undefined {
  return mockSuppliers.find(supplier => supplier.id === id);
}

export function getSuppliersByStatus(status: Supplier['status']): Supplier[] {
  return mockSuppliers.filter(supplier => supplier.status === status);
}

export function getSuppliersByRating(minRating: number): Supplier[] {
  return mockSuppliers.filter(supplier => supplier.rating >= minRating);
}

export function searchSuppliers(query: string): Supplier[] {
  const lowercaseQuery = query.toLowerCase();
  return mockSuppliers.filter(supplier => 
    supplier.name.toLowerCase().includes(lowercaseQuery) ||
    supplier.contactInfo.email.toLowerCase().includes(lowercaseQuery) ||
    supplier.contactInfo.contactPerson?.toLowerCase().includes(lowercaseQuery) ||
    supplier.metadata.specialties?.some(specialty => 
      specialty.toLowerCase().includes(lowercaseQuery)
    )
  );
}

export function getSuppliersBySpecialty(specialty: string): Supplier[] {
  return mockSuppliers.filter(supplier => 
    supplier.metadata.specialties?.some(s => 
      s.toLowerCase().includes(specialty.toLowerCase())
    )
  );
}

// Calculate supplier statistics
export function getSupplierStats(): {
  totalSuppliers: number;
  activeSuppliers: number;
  suspendedSuppliers: number;
  averageRating: number;
  totalProducts: number;
  averagePerformanceScore: number;
} {
  const totalSuppliers = mockSuppliers.length;
  const activeSuppliers = mockSuppliers.filter(s => s.status === 'active').length;
  const suspendedSuppliers = mockSuppliers.filter(s => s.status === 'suspended').length;
  
  const averageRating = mockSuppliers.reduce((sum, s) => sum + s.rating, 0) / totalSuppliers;
  const totalProducts = mockSuppliers.reduce((sum, s) => sum + s.totalProducts, 0);
  const averagePerformanceScore = mockSuppliers.reduce((sum, s) => sum + s.performanceScore, 0) / totalSuppliers;
  
  return {
    totalSuppliers,
    activeSuppliers,
    suspendedSuppliers,
    averageRating,
    totalProducts,
    averagePerformanceScore
  };
}
