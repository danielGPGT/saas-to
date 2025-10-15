export interface Contract {
  id: string;
  supplierId: string;
  contractNumber: string;
  name: string;
  description: string;
  type: 'supply' | 'service' | 'distribution' | 'exclusive';
  status: 'draft' | 'active' | 'expired' | 'terminated' | 'renewal_pending';
  startDate: string;
  endDate: string;
  renewalDate?: string;
  autoRenewal: boolean;
  
  // Financial terms
  commissionRate?: number;
  markupPercentage?: number;
  minimumGuarantee?: number;
  paymentTerms: string;
  currency: string;
  
  // Contract details
  terms: string;
  specialConditions: string[];
  penalties: string[];
  bonuses: string[];
  
  // Product/service scope
  applicableProducts: string[];
  applicableCategories: string[];
  exclusivityClause?: string;
  
  // Performance metrics
  performanceTargets: {
    metric: string;
    target: number;
    unit: string;
    period: 'monthly' | 'quarterly' | 'yearly';
  }[];
  
  // Documents
  attachments: {
    id: string;
    name: string;
    type: string;
    url: string;
    uploadedAt: string;
  }[];
  
  // Audit trail
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  lastModifiedBy: string;
  
  // Notifications
  notificationSettings: {
    renewalReminder: boolean;
    performanceAlerts: boolean;
    paymentReminders: boolean;
    expiryWarnings: boolean;
  };
}

export const mockContracts: Contract[] = [
  {
    id: 'contract-001',
    supplierId: 'supplier-001',
    contractNumber: 'CTR-2024-001',
    name: 'Exclusive Hotel Supply Agreement',
    description: 'Exclusive agreement for luxury hotel accommodations in Bali region',
    type: 'exclusive',
    status: 'active',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    renewalDate: '2024-11-01',
    autoRenewal: true,
    
    commissionRate: 12,
    markupPercentage: 15,
    minimumGuarantee: 50000,
    paymentTerms: 'Net 30',
    currency: 'USD',
    
    terms: 'This agreement covers exclusive supply of luxury hotel rooms in the Bali region with guaranteed availability and competitive pricing.',
    specialConditions: [
      'Minimum 50 room nights per month',
      'Priority booking window of 72 hours',
      'Exclusive access to premium suites',
      'Complimentary breakfast included'
    ],
    penalties: [
      'Late payment: 2% monthly interest',
      'Contract breach: 10% of annual value',
      'Service failure: Performance penalty as per SLA'
    ],
    bonuses: [
      'Volume bonus: 2% for 100+ room nights',
      'Performance bonus: 5% for 95%+ availability',
      'Early payment discount: 1% for payment within 15 days'
    ],
    
    applicableProducts: ['product-001', 'product-002'],
    applicableCategories: ['category-001'],
    exclusivityClause: 'Exclusive supplier for luxury accommodations in Bali region',
    
    performanceTargets: [
      { metric: 'Availability', target: 95, unit: '%', period: 'monthly' },
      { metric: 'Response Time', target: 2, unit: 'hours', period: 'monthly' },
      { metric: 'Customer Satisfaction', target: 4.5, unit: 'stars', period: 'quarterly' },
      { metric: 'Booking Volume', target: 100, unit: 'room nights', period: 'monthly' }
    ],
    
    attachments: [
      {
        id: 'att-001',
        name: 'Contract Document.pdf',
        type: 'application/pdf',
        url: '/contracts/contract-001.pdf',
        uploadedAt: '2024-01-01T00:00:00Z'
      },
      {
        id: 'att-002',
        name: 'Insurance Certificate.pdf',
        type: 'application/pdf',
        url: '/contracts/insurance-001.pdf',
        uploadedAt: '2024-01-05T00:00:00Z'
      }
    ],
    
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-06-15T10:30:00Z',
    createdBy: 'user-001',
    lastModifiedBy: 'user-002',
    
    notificationSettings: {
      renewalReminder: true,
      performanceAlerts: true,
      paymentReminders: true,
      expiryWarnings: true
    }
  },
  
  {
    id: 'contract-002',
    supplierId: 'supplier-002',
    contractNumber: 'CTR-2024-002',
    name: 'Activity Provider Service Agreement',
    description: 'Multi-activity provider agreement for adventure tours and experiences',
    type: 'service',
    status: 'active',
    startDate: '2024-03-01',
    endDate: '2025-02-28',
    autoRenewal: false,
    
    commissionRate: 18,
    paymentTerms: 'Net 15',
    currency: 'USD',
    
    terms: 'Service agreement for adventure activities including guided tours, equipment rental, and safety services.',
    specialConditions: [
      'Certified guides required for all activities',
      'Insurance coverage minimum $2M',
      'Equipment inspection quarterly',
      '24/7 emergency support'
    ],
    penalties: [
      'Safety violation: Immediate contract termination',
      'Equipment failure: Replacement cost + 20% penalty',
      'Guide certification lapse: $500 per incident'
    ],
    bonuses: [
      'Safety record bonus: 3% for zero incidents',
      'Customer rating bonus: 2% for 4.8+ rating',
      'Equipment maintenance bonus: 1% for perfect inspection record'
    ],
    
    applicableProducts: ['product-003', 'product-004', 'product-005'],
    applicableCategories: ['category-002'],
    
    performanceTargets: [
      { metric: 'Safety Record', target: 0, unit: 'incidents', period: 'monthly' },
      { metric: 'Customer Rating', target: 4.5, unit: 'stars', period: 'monthly' },
      { metric: 'Equipment Uptime', target: 98, unit: '%', period: 'monthly' },
      { metric: 'Guide Availability', target: 95, unit: '%', period: 'monthly' }
    ],
    
    attachments: [
      {
        id: 'att-003',
        name: 'Service Agreement.pdf',
        type: 'application/pdf',
        url: '/contracts/contract-002.pdf',
        uploadedAt: '2024-03-01T00:00:00Z'
      },
      {
        id: 'att-004',
        name: 'Insurance Policy.pdf',
        type: 'application/pdf',
        url: '/contracts/insurance-002.pdf',
        uploadedAt: '2024-03-01T00:00:00Z'
      },
      {
        id: 'att-005',
        name: 'Guide Certifications.pdf',
        type: 'application/pdf',
        url: '/contracts/certifications-002.pdf',
        uploadedAt: '2024-03-05T00:00:00Z'
      }
    ],
    
    createdAt: '2024-03-01T00:00:00Z',
    updatedAt: '2024-08-20T14:15:00Z',
    createdBy: 'user-001',
    lastModifiedBy: 'user-003',
    
    notificationSettings: {
      renewalReminder: true,
      performanceAlerts: true,
      paymentReminders: true,
      expiryWarnings: true
    }
  },
  
  {
    id: 'contract-003',
    supplierId: 'supplier-003',
    contractNumber: 'CTR-2024-003',
    name: 'Transfer Service Distribution Agreement',
    description: 'Exclusive distribution agreement for airport and hotel transfers',
    type: 'distribution',
    status: 'renewal_pending',
    startDate: '2023-06-01',
    endDate: '2024-05-31',
    renewalDate: '2024-04-01',
    autoRenewal: true,
    
    commissionRate: 20,
    minimumGuarantee: 25000,
    paymentTerms: 'Net 45',
    currency: 'USD',
    
    terms: 'Distribution agreement for exclusive transfer services covering airport pickups, hotel transfers, and city tours.',
    specialConditions: [
      'Fleet size minimum 20 vehicles',
      'GPS tracking required for all vehicles',
      'Driver background checks mandatory',
      '24/7 customer service support'
    ],
    penalties: [
      'Vehicle breakdown: $100 per incident',
      'Late arrival: $50 per occurrence',
      'Customer complaint: $25 per valid complaint'
    ],
    bonuses: [
      'Perfect punctuality: 5% monthly bonus',
      'Zero complaints: 3% monthly bonus',
      'Fleet expansion: 2% for each additional vehicle'
    ],
    
    applicableProducts: ['product-006', 'product-007'],
    applicableCategories: ['category-003'],
    exclusivityClause: 'Exclusive transfer provider for designated routes',
    
    performanceTargets: [
      { metric: 'Punctuality', target: 98, unit: '%', period: 'monthly' },
      { metric: 'Vehicle Availability', target: 95, unit: '%', period: 'monthly' },
      { metric: 'Customer Complaints', target: 0, unit: 'complaints', period: 'monthly' },
      { metric: 'Fleet Size', target: 20, unit: 'vehicles', period: 'quarterly' }
    ],
    
    attachments: [
      {
        id: 'att-006',
        name: 'Distribution Agreement.pdf',
        type: 'application/pdf',
        url: '/contracts/contract-003.pdf',
        uploadedAt: '2023-06-01T00:00:00Z'
      },
      {
        id: 'att-007',
        name: 'Fleet Insurance.pdf',
        type: 'application/pdf',
        url: '/contracts/fleet-insurance-003.pdf',
        uploadedAt: '2023-06-01T00:00:00Z'
      }
    ],
    
    createdAt: '2023-06-01T00:00:00Z',
    updatedAt: '2024-04-10T09:20:00Z',
    createdBy: 'user-002',
    lastModifiedBy: 'user-001',
    
    notificationSettings: {
      renewalReminder: true,
      performanceAlerts: true,
      paymentReminders: true,
      expiryWarnings: true
    }
  }
];

// Helper functions
export function getContractsBySupplier(supplierId: string): Contract[] {
  return mockContracts.filter(contract => contract.supplierId === supplierId);
}

export function getContractById(contractId: string): Contract | undefined {
  return mockContracts.find(contract => contract.id === contractId);
}

export function getContractsByStatus(status: Contract['status']): Contract[] {
  return mockContracts.filter(contract => contract.status === status);
}

export function getExpiringContracts(daysAhead: number = 30): Contract[] {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() + daysAhead);
  
  return mockContracts.filter(contract => {
    const endDate = new Date(contract.endDate);
    return endDate <= cutoffDate && contract.status === 'active';
  });
}

export function getActiveContracts(): Contract[] {
  return mockContracts.filter(contract => contract.status === 'active');
}
