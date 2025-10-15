export interface Category {
  id: string;
  tenantId: string;
  name: string;
  slug: string;
  description: string;
  icon?: string;
  color?: string;
  parentId?: string; // For subcategories
  isActive: boolean;
  productCount: number;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export const mockCategories: Category[] = [
  {
    id: 'cat_accommodation',
    tenantId: 'tenant_123',
    name: 'Accommodation',
    slug: 'accommodation',
    description: 'Hotels, resorts, and lodging options',
    icon: 'building',
    color: '#3b82f6',
    isActive: true,
    productCount: 2,
    displayOrder: 1,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'cat_activities',
    tenantId: 'tenant_123',
    name: 'Activities',
    slug: 'activities',
    description: 'Tours, experiences, and recreational activities',
    icon: 'compass',
    color: '#10b981',
    isActive: true,
    productCount: 2,
    displayOrder: 2,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'cat_transfers',
    tenantId: 'tenant_123',
    name: 'Transportation',
    slug: 'transportation',
    description: 'Transfers, transportation, and vehicle services',
    icon: 'car',
    color: '#f59e0b',
    isActive: true,
    productCount: 2,
    displayOrder: 3,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'cat_events',
    tenantId: 'tenant_123',
    name: 'Events',
    slug: 'events',
    description: 'Shows, concerts, and entertainment events',
    icon: 'ticket',
    color: '#8b5cf6',
    isActive: true,
    productCount: 2,
    displayOrder: 4,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z'
  }
];

// Helper functions
export function getCategoryById(id: string): Category | undefined {
  return mockCategories.find(category => category.id === id);
}

export function getCategoriesByStatus(isActive: boolean): Category[] {
  return mockCategories.filter(category => category.isActive === isActive);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return mockCategories.find(category => category.slug === slug);
}
