import { CategoryManagement } from '@/components/inventory/category-management';

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Product Categories</h1>
        <p className="text-muted-foreground">
          Manage product categories and their hierarchies
        </p>
      </div>
      <CategoryManagement />
    </div>
  );
}
