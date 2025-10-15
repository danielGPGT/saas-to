export interface ProductVariant {
  id: string;
  tenantId: string;
  parentProductId: string; // References parent product
  parentProductName: string; // For display
  name: string; // e.g., "Deluxe Ocean View Room", "Morning Snorkeling Tour"
  sku: string;
  description: string;
  variantType: 'room_type' | 'tour_time' | 'vehicle_type' | 'ticket_type' | 'package_level';
  configuration: Record<string, any>;
  capacity: {
    // For rooms
    minOccupancy?: number;
    maxOccupancy?: number;
    baseOccupancy?: number;
    extraBedAvailable?: boolean;
    
    // For activities
    minParticipants?: number;
    maxParticipants?: number;
    privateOption?: boolean;
    
    // For transfers
    passengerCapacity?: number;
    luggageCapacity?: number;
    
    // For events
    seatCount?: number;
  };
  metadata: {
    // For rooms
    bedType?: string;
    roomSizeSqm?: number;
    floor?: string;
    viewType?: string;
    amenities?: string[];
    
    // For activities
    durationHours?: number;
    startTimes?: string[];
    languages?: string[];
    difficulty?: string;
    included?: string[];
    notIncluded?: string[];
    requirements?: {
      minAge?: number;
      certification?: string;
      fitnessLevel?: string;
      swimmingRequired?: boolean;
    };
    
    // For transfers
    vehicleDetails?: {
      make: string;
      model: string;
      year: number;
      features: string[];
    };
    driverLanguage?: string[];
    
    // For events
    seatType?: string;
    viewQuality?: string;
  };
  images: string[];
  thumbnailUrl?: string;
  displayOrder: number;
  status: 'active' | 'inactive' | 'draft';
  isDefault: boolean;
  
  // Pricing (from rate sheets)
  baseCost?: number;
  sellingPrice?: number;
  margin?: number;
  marginPercent?: number;
  currency?: string;
  
  createdAt: string;
  updatedAt: string;
}

export const mockProductVariants: ProductVariant[] = [
  // Variants for Seaside Resort & Spa
  {
    id: 'var_001',
    tenantId: 'tenant_123',
    parentProductId: 'prod_hotel_001',
    parentProductName: 'Seaside Resort & Spa',
    name: 'Deluxe Ocean View Room',
    sku: 'SRS-DLX-OV',
    description: 'Spacious room with stunning direct ocean views and private balcony',
    variantType: 'room_type',
    configuration: {
      roomCategory: 'deluxe',
      viewType: 'ocean'
    },
    capacity: {
      minOccupancy: 1,
      maxOccupancy: 3,
      baseOccupancy: 2,
      extraBedAvailable: true
    },
    metadata: {
      bedType: '1 King or 2 Queens',
      roomSizeSqm: 45,
      floor: 'High floors (8-12)',
      viewType: 'Direct Ocean View',
      amenities: ['Balcony', 'Mini Bar', 'Coffee Machine', 'Safe', 'Bathrobes', 'Smart TV']
    },
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32'
    ],
    thumbnailUrl: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400',
    displayOrder: 1,
    status: 'active',
    isDefault: true,
    baseCost: 150.00,
    sellingPrice: 225.00,
    margin: 75.00,
    marginPercent: 50.00,
    currency: 'USD',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  {
    id: 'var_002',
    tenantId: 'tenant_123',
    parentProductId: 'prod_hotel_001',
    parentProductName: 'Seaside Resort & Spa',
    name: 'Standard Room',
    sku: 'SRS-STD',
    description: 'Comfortable room with garden views',
    variantType: 'room_type',
    configuration: {
      roomCategory: 'standard',
      viewType: 'garden'
    },
    capacity: {
      minOccupancy: 1,
      maxOccupancy: 2,
      baseOccupancy: 2,
      extraBedAvailable: false
    },
    metadata: {
      bedType: '1 Queen',
      roomSizeSqm: 30,
      floor: 'Low floors (2-5)',
      viewType: 'Garden View',
      amenities: ['WiFi', 'TV', 'Safe', 'Coffee Machine']
    },
    images: [],
    displayOrder: 2,
    status: 'active',
    isDefault: false,
    baseCost: 100.00,
    sellingPrice: 150.00,
    margin: 50.00,
    marginPercent: 50.00,
    currency: 'USD',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  {
    id: 'var_003',
    tenantId: 'tenant_123',
    parentProductId: 'prod_hotel_001',
    parentProductName: 'Seaside Resort & Spa',
    name: 'Presidential Suite',
    sku: 'SRS-PRES',
    description: 'Ultimate luxury suite with panoramic views and premium amenities',
    variantType: 'room_type',
    configuration: {
      roomCategory: 'suite',
      viewType: 'panoramic'
    },
    capacity: {
      minOccupancy: 1,
      maxOccupancy: 4,
      baseOccupancy: 2,
      extraBedAvailable: true
    },
    metadata: {
      bedType: '1 King + 1 Sofa Bed',
      roomSizeSqm: 120,
      floor: 'Penthouse',
      viewType: '360° Ocean and City Views',
      amenities: ['Private Balcony', 'Jacuzzi', 'Butler Service', 'Full Kitchen', 'Dining Area', 'Living Room']
    },
    images: [],
    displayOrder: 3,
    status: 'active',
    isDefault: false,
    baseCost: 400.00,
    sellingPrice: 650.00,
    margin: 250.00,
    marginPercent: 62.50,
    currency: 'USD',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  
  // Variants for Beachfront Paradise Hotel
  {
    id: 'var_004',
    tenantId: 'tenant_123',
    parentProductId: 'prod_hotel_002',
    parentProductName: 'Beachfront Paradise Hotel',
    name: 'Ocean View Room',
    sku: 'BPH-OV',
    description: 'Modern room with direct ocean views',
    variantType: 'room_type',
    configuration: {
      roomCategory: 'standard',
      viewType: 'ocean'
    },
    capacity: {
      minOccupancy: 1,
      maxOccupancy: 2,
      baseOccupancy: 2,
      extraBedAvailable: false
    },
    metadata: {
      bedType: '1 King or 2 Queens',
      roomSizeSqm: 35,
      floor: 'Mid floors (3-7)',
      viewType: 'Ocean View',
      amenities: ['Balcony', 'Mini Bar', 'WiFi', 'TV', 'Safe']
    },
    images: [],
    displayOrder: 1,
    status: 'active',
    isDefault: true,
    baseCost: 120.00,
    sellingPrice: 180.00,
    margin: 60.00,
    marginPercent: 50.00,
    currency: 'USD',
    createdAt: '2025-01-16T09:00:00Z',
    updatedAt: '2025-01-16T09:00:00Z'
  },
  {
    id: 'var_005',
    tenantId: 'tenant_123',
    parentProductId: 'prod_hotel_002',
    parentProductName: 'Beachfront Paradise Hotel',
    name: 'Garden View Room',
    sku: 'BPH-GV',
    description: 'Comfortable room with tropical garden views',
    variantType: 'room_type',
    configuration: {
      roomCategory: 'standard',
      viewType: 'garden'
    },
    capacity: {
      minOccupancy: 1,
      maxOccupancy: 2,
      baseOccupancy: 2,
      extraBedAvailable: false
    },
    metadata: {
      bedType: '1 Queen',
      roomSizeSqm: 28,
      floor: 'Low floors (1-3)',
      viewType: 'Garden View',
      amenities: ['WiFi', 'TV', 'Safe', 'Coffee Machine']
    },
    images: [],
    displayOrder: 2,
    status: 'active',
    isDefault: false,
    baseCost: 90.00,
    sellingPrice: 135.00,
    margin: 45.00,
    marginPercent: 50.00,
    currency: 'USD',
    createdAt: '2025-01-16T09:00:00Z',
    updatedAt: '2025-01-16T09:00:00Z'
  },
  
  // Variants for Island Adventures Tours
  {
    id: 'var_101',
    tenantId: 'tenant_123',
    parentProductId: 'prod_activity_001',
    parentProductName: 'Island Adventures Tours',
    name: 'Snorkeling Tour - Morning Session',
    sku: 'IAT-SNK-AM',
    description: 'Explore vibrant coral reefs in the morning calm waters',
    variantType: 'tour_time',
    configuration: {
      tourType: 'snorkeling',
      timeSlot: 'morning'
    },
    capacity: {
      minParticipants: 4,
      maxParticipants: 20,
      privateOption: true
    },
    metadata: {
      durationHours: 3,
      startTimes: ['08:00', '09:00'],
      languages: ['English', 'Spanish'],
      difficulty: 'Easy',
      included: ['Equipment', 'Snacks', 'Drinks', 'Guide', 'Photos'],
      notIncluded: ['Hotel pickup', 'Gratuities'],
      requirements: {
        minAge: 6,
        swimmingRequired: false,
        fitnessLevel: 'Basic'
      }
    },
    images: [],
    displayOrder: 1,
    status: 'active',
    isDefault: true,
    baseCost: 45.00,
    sellingPrice: 75.00,
    margin: 30.00,
    marginPercent: 66.67,
    currency: 'USD',
    createdAt: '2025-01-20T09:00:00Z',
    updatedAt: '2025-01-20T09:00:00Z'
  },
  {
    id: 'var_102',
    tenantId: 'tenant_123',
    parentProductId: 'prod_activity_001',
    parentProductName: 'Island Adventures Tours',
    name: 'Scuba Diving - Full Day',
    sku: 'IAT-SCUBA-FD',
    description: 'Two-tank dive exploring the best dive sites around the island',
    variantType: 'tour_time',
    configuration: {
      tourType: 'scuba',
      timeSlot: 'full_day'
    },
    capacity: {
      minParticipants: 2,
      maxParticipants: 8,
      privateOption: true
    },
    metadata: {
      durationHours: 8,
      startTimes: ['07:00'],
      languages: ['English'],
      difficulty: 'Moderate',
      included: ['Equipment', 'Lunch', 'Drinks', 'Instructor', '2 Dives', 'Tank Fills'],
      notIncluded: ['Certification', 'Underwater camera rental'],
      requirements: {
        minAge: 12,
        certification: 'PADI Open Water or equivalent',
        fitnessLevel: 'Good'
      }
    },
    images: [],
    displayOrder: 2,
    status: 'active',
    isDefault: false,
    baseCost: 120.00,
    sellingPrice: 195.00,
    margin: 75.00,
    marginPercent: 62.50,
    currency: 'USD',
    createdAt: '2025-01-20T09:00:00Z',
    updatedAt: '2025-01-20T09:00:00Z'
  },
  {
    id: 'var_103',
    tenantId: 'tenant_123',
    parentProductId: 'prod_activity_001',
    parentProductName: 'Island Adventures Tours',
    name: 'Sunset Kayaking Tour',
    sku: 'IAT-KAYAK-SUN',
    description: 'Peaceful kayaking tour during the magical sunset hours',
    variantType: 'tour_time',
    configuration: {
      tourType: 'kayaking',
      timeSlot: 'sunset'
    },
    capacity: {
      minParticipants: 2,
      maxParticipants: 12,
      privateOption: false
    },
    metadata: {
      durationHours: 2.5,
      startTimes: ['17:30'],
      languages: ['English', 'Spanish'],
      difficulty: 'Easy',
      included: ['Kayak', 'Paddle', 'Life Jacket', 'Guide', 'Water'],
      notIncluded: ['Hotel pickup', 'Gratuities'],
      requirements: {
        minAge: 8,
        swimmingRequired: true,
        fitnessLevel: 'Basic'
      }
    },
    images: [],
    displayOrder: 3,
    status: 'active',
    isDefault: false,
    baseCost: 35.00,
    sellingPrice: 55.00,
    margin: 20.00,
    marginPercent: 57.14,
    currency: 'USD',
    createdAt: '2025-01-20T09:00:00Z',
    updatedAt: '2025-01-20T09:00:00Z'
  },
  
  // Variants for Sunset Sailing Charters
  {
    id: 'var_201',
    tenantId: 'tenant_123',
    parentProductId: 'prod_activity_002',
    parentProductName: 'Sunset Sailing Charters',
    name: 'Private Sunset Sail (2 hours)',
    sku: 'SSC-PRIVATE-2H',
    description: 'Exclusive private sailing experience for up to 6 guests',
    variantType: 'tour_time',
    configuration: {
      charterType: 'private',
      duration: '2_hours'
    },
    capacity: {
      minParticipants: 2,
      maxParticipants: 6,
      privateOption: true
    },
    metadata: {
      durationHours: 2,
      startTimes: ['17:00', '18:00'],
      languages: ['English', 'French'],
      difficulty: 'Easy',
      included: ['Private Yacht', 'Captain', 'Crew', 'Champagne', 'Appetizers', 'Music System'],
      notIncluded: ['Gratuities', 'Additional beverages'],
      requirements: {
        minAge: 0,
        swimmingRequired: false,
        fitnessLevel: 'Any'
      }
    },
    images: [],
    displayOrder: 1,
    status: 'active',
    isDefault: true,
    baseCost: 300.00,
    sellingPrice: 450.00,
    margin: 150.00,
    marginPercent: 50.00,
    currency: 'USD',
    createdAt: '2025-01-22T08:00:00Z',
    updatedAt: '2025-01-22T08:00:00Z'
  },
  {
    id: 'var_202',
    tenantId: 'tenant_123',
    parentProductId: 'prod_activity_002',
    parentProductName: 'Sunset Sailing Charters',
    name: 'Group Sunset Sail (3 hours)',
    sku: 'SSC-GROUP-3H',
    description: 'Shared sailing experience with other guests, perfect for meeting new people',
    variantType: 'tour_time',
    configuration: {
      charterType: 'group',
      duration: '3_hours'
    },
    capacity: {
      minParticipants: 1,
      maxParticipants: 12,
      privateOption: false
    },
    metadata: {
      durationHours: 3,
      startTimes: ['16:30'],
      languages: ['English', 'French'],
      difficulty: 'Easy',
      included: ['Sailing Yacht', 'Captain', 'Crew', 'Wine', 'Light Snacks', 'Music'],
      notIncluded: ['Gratuities', 'Additional beverages'],
      requirements: {
        minAge: 0,
        swimmingRequired: false,
        fitnessLevel: 'Any'
      }
    },
    images: [],
    displayOrder: 2,
    status: 'active',
    isDefault: false,
    baseCost: 85.00,
    sellingPrice: 125.00,
    margin: 40.00,
    marginPercent: 47.06,
    currency: 'USD',
    createdAt: '2025-01-22T08:00:00Z',
    updatedAt: '2025-01-22T08:00:00Z'
  },
  
  // Variants for Airport Express Transfers
  {
    id: 'var_301',
    tenantId: 'tenant_123',
    parentProductId: 'prod_transfer_001',
    parentProductName: 'Airport Express Transfers',
    name: 'Private Sedan (1-3 passengers)',
    sku: 'AET-SEDAN',
    description: 'Comfortable private sedan for up to 3 passengers',
    variantType: 'vehicle_type',
    configuration: {
      vehicleClass: 'sedan'
    },
    capacity: {
      passengerCapacity: 3,
      luggageCapacity: 3
    },
    metadata: {
      vehicleDetails: {
        make: 'Toyota',
        model: 'Camry',
        year: 2023,
        features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottles']
      },
      driverLanguage: ['English', 'Spanish']
    },
    images: [],
    displayOrder: 1,
    status: 'active',
    isDefault: true,
    baseCost: 35.00,
    sellingPrice: 55.00,
    margin: 20.00,
    marginPercent: 57.14,
    currency: 'USD',
    createdAt: '2025-01-25T08:00:00Z',
    updatedAt: '2025-01-25T08:00:00Z'
  },
  {
    id: 'var_302',
    tenantId: 'tenant_123',
    parentProductId: 'prod_transfer_001',
    parentProductName: 'Airport Express Transfers',
    name: 'Private Van (4-8 passengers)',
    sku: 'AET-VAN',
    description: 'Spacious van perfect for families or groups',
    variantType: 'vehicle_type',
    configuration: {
      vehicleClass: 'van'
    },
    capacity: {
      passengerCapacity: 8,
      luggageCapacity: 8
    },
    metadata: {
      vehicleDetails: {
        make: 'Mercedes',
        model: 'Sprinter',
        year: 2023,
        features: ['AC', 'WiFi', 'Phone Charger', 'Water Bottles', 'Extra Legroom']
      },
      driverLanguage: ['English', 'Spanish']
    },
    images: [],
    displayOrder: 2,
    status: 'active',
    isDefault: false,
    baseCost: 60.00,
    sellingPrice: 95.00,
    margin: 35.00,
    marginPercent: 58.33,
    currency: 'USD',
    createdAt: '2025-01-25T08:00:00Z',
    updatedAt: '2025-01-25T08:00:00Z'
  },
  {
    id: 'var_303',
    tenantId: 'tenant_123',
    parentProductId: 'prod_transfer_001',
    parentProductName: 'Airport Express Transfers',
    name: 'Shared Shuttle',
    sku: 'AET-SHUTTLE',
    description: 'Cost-effective shared shuttle service',
    variantType: 'vehicle_type',
    configuration: {
      vehicleClass: 'shuttle'
    },
    capacity: {
      passengerCapacity: 12,
      luggageCapacity: 12
    },
    metadata: {
      vehicleDetails: {
        make: 'Ford',
        model: 'Transit',
        year: 2022,
        features: ['AC', 'WiFi', 'Phone Charger']
      },
      driverLanguage: ['English']
    },
    images: [],
    displayOrder: 3,
    status: 'active',
    isDefault: false,
    baseCost: 15.00,
    sellingPrice: 25.00,
    margin: 10.00,
    marginPercent: 66.67,
    currency: 'USD',
    createdAt: '2025-01-25T08:00:00Z',
    updatedAt: '2025-01-25T08:00:00Z'
  },
  
  // Variants for Luxury Car Service
  {
    id: 'var_401',
    tenantId: 'tenant_123',
    parentProductId: 'prod_transfer_002',
    parentProductName: 'Luxury Car Service',
    name: 'Luxury Sedan',
    sku: 'LCS-SEDAN',
    description: 'Premium luxury sedan with professional chauffeur',
    variantType: 'vehicle_type',
    configuration: {
      vehicleClass: 'luxury_sedan'
    },
    capacity: {
      passengerCapacity: 4,
      luggageCapacity: 4
    },
    metadata: {
      vehicleDetails: {
        make: 'Mercedes-Benz',
        model: 'S-Class',
        year: 2024,
        features: ['Premium Leather', 'WiFi', 'Champagne Service', 'Newspapers', 'Phone Charger']
      },
      driverLanguage: ['English', 'French', 'Spanish']
    },
    images: [],
    displayOrder: 1,
    status: 'active',
    isDefault: true,
    baseCost: 80.00,
    sellingPrice: 120.00,
    margin: 40.00,
    marginPercent: 50.00,
    currency: 'USD',
    createdAt: '2025-01-26T10:00:00Z',
    updatedAt: '2025-01-26T10:00:00Z'
  },
  {
    id: 'var_402',
    tenantId: 'tenant_123',
    parentProductId: 'prod_transfer_002',
    parentProductName: 'Luxury Car Service',
    name: 'Luxury SUV',
    sku: 'LCS-SUV',
    description: 'Premium luxury SUV with enhanced comfort',
    variantType: 'vehicle_type',
    configuration: {
      vehicleClass: 'luxury_suv'
    },
    capacity: {
      passengerCapacity: 6,
      luggageCapacity: 6
    },
    metadata: {
      vehicleDetails: {
        make: 'Cadillac',
        model: 'Escalade',
        year: 2024,
        features: ['Premium Leather', 'WiFi', 'Entertainment System', 'Refrigerator', 'Phone Charger']
      },
      driverLanguage: ['English', 'French', 'Spanish']
    },
    images: [],
    displayOrder: 2,
    status: 'active',
    isDefault: false,
    baseCost: 100.00,
    sellingPrice: 150.00,
    margin: 50.00,
    marginPercent: 50.00,
    currency: 'USD',
    createdAt: '2025-01-26T10:00:00Z',
    updatedAt: '2025-01-26T10:00:00Z'
  },
  
  // Variants for Theater Show: Magic Nights
  {
    id: 'var_501',
    tenantId: 'tenant_123',
    parentProductId: 'prod_venue_001',
    parentProductName: 'Theater Show: Magic Nights',
    name: 'VIP Seating',
    sku: 'TSMN-VIP',
    description: 'Premium front-row seating with meet & greet',
    variantType: 'ticket_type',
    configuration: {
      seatCategory: 'vip',
      perks: 'meet_greet'
    },
    capacity: {
      seatCount: 20
    },
    metadata: {
      seatType: 'VIP Front Row',
      viewQuality: 'Excellent',
      amenities: ['Meet & Greet', 'Complimentary Drinks', 'Program Book', 'Photo Opportunity']
    },
    images: [],
    displayOrder: 1,
    status: 'active',
    isDefault: true,
    baseCost: 45.00,
    sellingPrice: 85.00,
    margin: 40.00,
    marginPercent: 88.89,
    currency: 'USD',
    createdAt: '2025-01-28T11:00:00Z',
    updatedAt: '2025-01-28T11:00:00Z'
  },
  {
    id: 'var_502',
    tenantId: 'tenant_123',
    parentProductId: 'prod_venue_001',
    parentProductName: 'Theater Show: Magic Nights',
    name: 'Standard Seating',
    sku: 'TSMN-STD',
    description: 'Great view seating in the main theater',
    variantType: 'ticket_type',
    configuration: {
      seatCategory: 'standard'
    },
    capacity: {
      seatCount: 150
    },
    metadata: {
      seatType: 'Standard Orchestra',
      viewQuality: 'Good',
      amenities: ['Program Book']
    },
    images: [],
    displayOrder: 2,
    status: 'active',
    isDefault: false,
    baseCost: 25.00,
    sellingPrice: 45.00,
    margin: 20.00,
    marginPercent: 80.00,
    currency: 'USD',
    createdAt: '2025-01-28T11:00:00Z',
    updatedAt: '2025-01-28T11:00:00Z'
  },
  {
    id: 'var_503',
    tenantId: 'tenant_123',
    parentProductId: 'prod_venue_001',
    parentProductName: 'Theater Show: Magic Nights',
    name: 'Balcony Seating',
    sku: 'TSMN-BAL',
    description: 'Elevated seating with unique perspective',
    variantType: 'ticket_type',
    configuration: {
      seatCategory: 'balcony'
    },
    capacity: {
      seatCount: 80
    },
    metadata: {
      seatType: 'Balcony',
      viewQuality: 'Fair',
      amenities: ['Program Book']
    },
    images: [],
    displayOrder: 3,
    status: 'active',
    isDefault: false,
    baseCost: 20.00,
    sellingPrice: 35.00,
    margin: 15.00,
    marginPercent: 75.00,
    currency: 'USD',
    createdAt: '2025-01-28T11:00:00Z',
    updatedAt: '2025-01-28T11:00:00Z'
  },
  
  // Variants for Concert Hall: Jazz Nights
  {
    id: 'var_601',
    tenantId: 'tenant_123',
    parentProductId: 'prod_venue_002',
    parentProductName: 'Concert Hall: Jazz Nights',
    name: 'Premium Seating',
    sku: 'CHJN-PREM',
    description: 'Best acoustics and view in the intimate concert hall',
    variantType: 'ticket_type',
    configuration: {
      seatCategory: 'premium'
    },
    capacity: {
      seatCount: 40
    },
    metadata: {
      seatType: 'Premium Orchestra',
      viewQuality: 'Excellent',
      amenities: ['Wine Service', 'Program Book']
    },
    images: [],
    displayOrder: 1,
    status: 'active',
    isDefault: true,
    baseCost: 35.00,
    sellingPrice: 65.00,
    margin: 30.00,
    marginPercent: 85.71,
    currency: 'USD',
    createdAt: '2025-01-30T14:00:00Z',
    updatedAt: '2025-01-30T14:00:00Z'
  },
  {
    id: 'var_602',
    tenantId: 'tenant_123',
    parentProductId: 'prod_venue_002',
    parentProductName: 'Concert Hall: Jazz Nights',
    name: 'General Admission',
    sku: 'CHJN-GA',
    description: 'Great sound and atmosphere in the concert hall',
    variantType: 'ticket_type',
    configuration: {
      seatCategory: 'general'
    },
    capacity: {
      seatCount: 100
    },
    metadata: {
      seatType: 'General Admission',
      viewQuality: 'Good',
      amenities: ['Program Book']
    },
    images: [],
    displayOrder: 2,
    status: 'active',
    isDefault: false,
    baseCost: 20.00,
    sellingPrice: 40.00,
    margin: 20.00,
    marginPercent: 100.00,
    currency: 'USD',
    createdAt: '2025-01-30T14:00:00Z',
    updatedAt: '2025-01-30T14:00:00Z'
  }
];

// Helper functions
export function getVariantsByParent(parentId: string): ProductVariant[] {
  return mockProductVariants.filter(v => v.parentProductId === parentId);
}

export function getParentForVariant(variantId: string): string | undefined {
  const variant = mockProductVariants.find(v => v.id === variantId);
  return variant?.parentProductId;
}

export function getVariantById(variantId: string): ProductVariant | undefined {
  return mockProductVariants.find(v => v.id === variantId);
}

export function getVariantsByType(variantType: ProductVariant['variantType']): ProductVariant[] {
  return mockProductVariants.filter(v => v.variantType === variantType);
}

export function searchVariants(query: string): ProductVariant[] {
  const lowercaseQuery = query.toLowerCase();
  return mockProductVariants.filter(variant => 
    variant.name.toLowerCase().includes(lowercaseQuery) ||
    variant.parentProductName.toLowerCase().includes(lowercaseQuery) ||
    variant.sku.toLowerCase().includes(lowercaseQuery) ||
    variant.description.toLowerCase().includes(lowercaseQuery)
  );
}
