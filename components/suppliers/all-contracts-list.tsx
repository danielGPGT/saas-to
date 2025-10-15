'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  Calendar, 
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  Users,
  Building
} from 'lucide-react';
import { mockContracts, mockSuppliers } from '@/lib/mock-data';
import Link from 'next/link';

export function AllContractsList() {
  const [contracts] = useState(mockContracts);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [supplierFilter, setSupplierFilter] = useState<string>('all');

  const filteredContracts = contracts.filter(contract => {
    const supplier = mockSuppliers.find(s => s.id === contract.supplierId);
    const matchesSearch = contract.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.contractNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || contract.status === statusFilter;
    const matchesType = typeFilter === 'all' || contract.type === typeFilter;
    const matchesSupplier = supplierFilter === 'all' || contract.supplierId === supplierFilter;
    
    return matchesSearch && matchesStatus && matchesType && matchesSupplier;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'expired': return 'bg-red-100 text-red-800 border-red-200';
      case 'renewal_pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'draft': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'terminated': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'exclusive': return 'bg-purple-100 text-purple-800';
      case 'supply': return 'bg-blue-100 text-blue-800';
      case 'service': return 'bg-green-100 text-green-800';
      case 'distribution': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isExpiringSoon = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const daysUntilExpiry = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  };

  const isExpired = (endDate: string) => {
    return new Date(endDate) < new Date();
  };

  const getSupplierName = (supplierId: string) => {
    return mockSuppliers.find(s => s.id === supplierId)?.name || 'Unknown Supplier';
  };

  const expiringContracts = contracts.filter(c => isExpiringSoon(c.endDate) && c.status === 'active');
  const expiredContracts = contracts.filter(c => isExpired(c.endDate) && c.status === 'active');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">All Contracts</h1>
          <p className="text-muted-foreground">
            Manage and monitor contracts across all suppliers
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Contract
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Contract</DialogTitle>
            </DialogHeader>
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Contract creation form coming soon...</p>
              <p className="text-sm">This will include all contract details and terms</p>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Alert Cards */}
      {(expiringContracts.length > 0 || expiredContracts.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {expiringContracts.length > 0 && (
            <Card className="border-l-4 border-l-yellow-500 bg-yellow-50">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  <div>
                    <p className="font-medium">Contracts Expiring Soon</p>
                    <p className="text-sm text-muted-foreground">
                      {expiringContracts.length} contracts expire within 30 days
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {expiredContracts.length > 0 && (
            <Card className="border-l-4 border-l-red-500 bg-red-50">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="font-medium">Expired Contracts</p>
                    <p className="text-sm text-muted-foreground">
                      {expiredContracts.length} contracts have expired and need attention
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search contracts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
            <SelectItem value="renewal_pending">Renewal Pending</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="terminated">Terminated</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="exclusive">Exclusive</SelectItem>
            <SelectItem value="supply">Supply</SelectItem>
            <SelectItem value="service">Service</SelectItem>
            <SelectItem value="distribution">Distribution</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={supplierFilter} onValueChange={setSupplierFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Supplier" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Suppliers</SelectItem>
            {mockSuppliers.map((supplier) => (
              <SelectItem key={supplier.id} value={supplier.id}>
                {supplier.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Contracts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredContracts.map((contract) => (
          <Card key={contract.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <CardTitle className="text-lg">{contract.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{contract.contractNumber}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {isExpiringSoon(contract.endDate) && (
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  )}
                  <Badge className={getStatusColor(contract.status)}>
                    {contract.status.replace('_', ' ')}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <Link 
                  href={`/suppliers/${contract.supplierId}`}
                  className="text-blue-600 hover:underline font-medium"
                >
                  {getSupplierName(contract.supplierId)}
                </Link>
              </div>
              
              <p className="text-sm text-muted-foreground">{contract.description}</p>
              
              <div className="flex items-center justify-between">
                <Badge variant="outline" className={getTypeColor(contract.type)}>
                  {contract.type}
                </Badge>
                {contract.commissionRate && (
                  <span className="text-sm font-medium">
                    {contract.commissionRate}% commission
                  </span>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium">Start Date</p>
                  <p className="text-muted-foreground">
                    {new Date(contract.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="font-medium">End Date</p>
                  <p className={`${
                    isExpired(contract.endDate) ? 'text-red-600' :
                    isExpiringSoon(contract.endDate) ? 'text-yellow-600' :
                    'text-muted-foreground'
                  }`}>
                    {new Date(contract.endDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              {contract.minimumGuarantee && (
                <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    <span className="font-medium">Minimum Guarantee:</span>{' '}
                    ${contract.minimumGuarantee.toLocaleString()} {contract.currency}
                  </span>
                </div>
              )}
              
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-2">
                  <Link href={`/suppliers/${contract.supplierId}/contracts/${contract.id}`}>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredContracts.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No contracts found</h3>
            <p className="text-muted-foreground text-center mb-4">
              {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' || supplierFilter !== 'all'
                ? "Try adjusting your search or filter criteria"
                : "No contracts have been created yet"
              }
            </p>
            {!searchTerm && statusFilter === 'all' && typeFilter === 'all' && supplierFilter === 'all' && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create First Contract
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Contract</DialogTitle>
                  </DialogHeader>
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Contract creation form coming soon...</p>
                    <p className="text-sm">This will include all contract details and terms</p>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
