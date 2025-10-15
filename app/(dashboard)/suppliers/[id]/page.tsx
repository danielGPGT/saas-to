import { SupplierDetail } from '@/components/suppliers/supplier-detail';

interface SupplierDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function SupplierDetailPage({ params }: SupplierDetailPageProps) {
  const { id } = await params;
  return <SupplierDetail supplierId={id} />;
}
