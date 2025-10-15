import { SupplierList } from '@/components/suppliers/supplier-list';

export default function SuppliersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Suppliers</h1>
        <p className="text-muted-foreground">
          Manage your supplier relationships and contracts
        </p>
      </div>

      <SupplierList />
    </div>
  );
}
