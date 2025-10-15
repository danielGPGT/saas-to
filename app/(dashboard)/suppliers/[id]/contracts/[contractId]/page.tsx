import { ContractDetail } from '@/components/suppliers/contract-detail';

interface ContractDetailPageProps {
  params: Promise<{ id: string; contractId: string }>;
}

export default async function ContractDetailPage({ params }: ContractDetailPageProps) {
  const { id, contractId } = await params;
  return <ContractDetail supplierId={id} contractId={contractId} />;
}
