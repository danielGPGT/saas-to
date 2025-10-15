import { AllContractsList } from '@/components/suppliers/all-contracts-list';

export default function ContractsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">All Contracts</h1>
        <p className="text-muted-foreground">
          Manage and monitor all supplier contracts across the organization
        </p>
      </div>
      <AllContractsList />
    </div>
  );
}
