import { ContractsList } from '@/components/suppliers/contracts-list';

interface SupplierContractsPageProps {
  params: Promise<{ id: string }>;
}

export default async function SupplierContractsPage({ params }: SupplierContractsPageProps) {
  const { id } = await params;
  return <ContractsList supplierId={id} />;
}
