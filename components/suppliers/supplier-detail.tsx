'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Users, 
  FileText, 
  TrendingUp,
  Calendar,
  DollarSign,
  Star,
  Edit,
  Plus,
  ExternalLink
} from 'lucide-react';
import { mockSuppliers, getSupplierById } from '@/lib/mock-data/suppliers';
import { getContractsBySupplier } from '@/lib/mock-data/contracts';
import Link from 'next/link';

interface SupplierDetailProps {
  supplierId: string;
}

export function SupplierDetail({ supplierId }: SupplierDetailProps) {
  const supplier = getSupplierById(supplierId);
  const contracts = getContractsBySupplier(supplierId);
  
  if (!supplier) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Supplier not found</h3>
          <p className="text-muted-foreground">The requested supplier could not be found.</p>
        </div>
      </div>
    );
  }

  const activeContracts = contracts.filter(c => c.status === 'active').length;
  const totalContractValue = contracts
    .filter(c => c.status === 'active')
    .reduce((sum, c) => sum + (c.minimumGuarantee || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{supplier.name}</h1>
          <p className="text-muted-foreground">{supplier.description}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Supplier
          </Button>
          <Link href={`/suppliers/${supplierId}/contracts`}>
            <Button>
              <FileText className="h-4 w-4 mr-2" />
              View Contracts
            </Button>
          </Link>
        </div>
      </div>

      {/* Status and Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                supplier.status === 'active' ? 'bg-green-500' : 
                supplier.status === 'inactive' ? 'bg-red-500' : 'bg-yellow-500'
              }`} />
              <span className="text-sm font-medium">Status</span>
            </div>
            <p className="text-2xl font-bold mt-1 capitalize">{supplier.status}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Active Contracts</span>
            </div>
            <p className="text-2xl font-bold mt-1">{activeContracts}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Contract Value</span>
            </div>
            <p className="text-2xl font-bold mt-1">${totalContractValue.toLocaleString()}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Rating</span>
            </div>
            <p className="text-2xl font-bold mt-1">{supplier.rating.toFixed(1)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="contracts">Contracts</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href={`mailto:${supplier.contactInfo.email}`} className="text-blue-600 hover:underline">
                      {supplier.contactInfo.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a href={`tel:${supplier.contactInfo.phone}`} className="text-blue-600 hover:underline">
                      {supplier.contactInfo.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-muted-foreground">{supplier.contactInfo.address}</p>
                  </div>
                </div>
                
                {supplier.contactInfo.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Website</p>
                      <a 
                        href={supplier.contactInfo.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline flex items-center gap-1"
                      >
                        {supplier.contactInfo.website}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Business Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Business Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium">Payment Method</p>
                  <Badge variant="outline" className="mt-1">
                    {supplier.paymentTerms.method}
                  </Badge>
                </div>
                
                <div>
                  <p className="font-medium">Specialties</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {supplier.metadata.specialties?.map((specialty) => (
                      <Badge key={specialty} variant="secondary">
                        {specialty}
                      </Badge>
                    )) || <span className="text-muted-foreground">None specified</span>}
                  </div>
                </div>
                
                <div>
                  <p className="font-medium">Established</p>
                  <p className="text-muted-foreground">
                    {supplier.metadata.establishedYear || 'Not specified'}
                  </p>
                </div>
                
                <div>
                  <p className="font-medium">Payment Terms</p>
                  <p className="text-muted-foreground">
                    {supplier.paymentTerms.terms || `${supplier.paymentTerms.netDays || 30} days`}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { action: 'Contract renewed', date: '2024-01-15', type: 'contract' },
                  { action: 'Performance review completed', date: '2024-01-10', type: 'performance' },
                  { action: 'Payment received', date: '2024-01-05', type: 'payment' },
                  { action: 'New contract signed', date: '2023-12-20', type: 'contract' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'contract' ? 'bg-blue-500' :
                        activity.type === 'performance' ? 'bg-green-500' : 'bg-yellow-500'
                      }`} />
                      <span className="font-medium">{activity.action}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(activity.date).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Contracts</h3>
            <Link href={`/suppliers/${supplierId}/contracts`}>
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                View All Contracts
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {contracts.slice(0, 4).map((contract) => (
              <Card key={contract.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{contract.name}</CardTitle>
                    <Badge 
                      variant={
                        contract.status === 'active' ? 'default' :
                        contract.status === 'expired' ? 'destructive' :
                        contract.status === 'renewal_pending' ? 'secondary' : 'outline'
                      }
                    >
                      {contract.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {contract.contractNumber}
                    </p>
                    <p className="text-sm">
                      {new Date(contract.startDate).toLocaleDateString()} - {new Date(contract.endDate).toLocaleDateString()}
                    </p>
                    {contract.commissionRate && (
                      <p className="text-sm font-medium">
                        Commission: {contract.commissionRate}%
                      </p>
                    )}
                  </div>
                  <div className="flex justify-end mt-4">
                    <Link href={`/suppliers/${supplierId}/contracts/${contract.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Performance analytics coming soon...</p>
                <p className="text-sm">This will show supplier performance metrics and KPIs</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Documents & Files</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Document management coming soon...</p>
                <p className="text-sm">This will show all supplier-related documents and files</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
