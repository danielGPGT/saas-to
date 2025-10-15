'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Calendar, 
  DollarSign, 
  Users, 
  Target, 
  AlertTriangle,
  CheckCircle,
  Download,
  Edit,
  Bell,
  TrendingUp,
  Shield,
  Clock,
  Star,
  ArrowLeft
} from 'lucide-react';
import { getContractById, getSupplierById } from '@/lib/mock-data';
import Link from 'next/link';

interface ContractDetailProps {
  supplierId: string;
  contractId: string;
}

export function ContractDetail({ supplierId, contractId }: ContractDetailProps) {
  const contract = getContractById(contractId);
  const supplier = getSupplierById(supplierId);
  
  if (!contract) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Contract not found</h3>
          <p className="text-muted-foreground">The requested contract could not be found.</p>
        </div>
      </div>
    );
  }

  const contractProgress = () => {
    const start = new Date(contract.startDate);
    const end = new Date(contract.endDate);
    const now = new Date();
    const total = end.getTime() - start.getTime();
    const elapsed = now.getTime() - start.getTime();
    return Math.min(Math.max((elapsed / total) * 100, 0), 100);
  };

  const isExpiringSoon = () => {
    const endDate = new Date(contract.endDate);
    const now = new Date();
    const daysUntilExpiry = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  };

  const isExpired = () => {
    return new Date(contract.endDate) < new Date();
  };

  const getStatusColor = () => {
    if (isExpired()) return 'bg-red-100 text-red-800 border-red-200';
    if (isExpiringSoon()) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (contract.status === 'active') return 'bg-green-100 text-green-800 border-green-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href={`/suppliers/${supplierId}/contracts`}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Contracts
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">{contract.name}</h1>
            <p className="text-muted-foreground">{contract.contractNumber}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Contract
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      {/* Status and Progress */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                contract.status === 'active' ? 'bg-green-500' : 
                contract.status === 'expired' ? 'bg-red-500' : 'bg-yellow-500'
              }`} />
              <span className="text-sm font-medium">Status</span>
            </div>
            <p className="text-2xl font-bold mt-1 capitalize">
              {contract.status.replace('_', ' ')}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Duration</span>
            </div>
            <p className="text-2xl font-bold mt-1">
              {Math.ceil((new Date(contract.endDate).getTime() - new Date(contract.startDate).getTime()) / (1000 * 60 * 60 * 24))} days
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Progress</span>
            </div>
            <div className="mt-2">
              <Progress value={contractProgress()} className="h-2" />
              <p className="text-sm text-muted-foreground mt-1">
                {contractProgress().toFixed(0)}% complete
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Commission</span>
            </div>
            <p className="text-2xl font-bold mt-1">
              {contract.commissionRate || 0}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      {(isExpiringSoon() || isExpired()) && (
        <Card className={`border-l-4 ${
          isExpired() ? 'border-l-red-500 bg-red-50' : 'border-l-yellow-500 bg-yellow-50'
        }`}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className={`h-5 w-5 ${
                isExpired() ? 'text-red-500' : 'text-yellow-500'
              }`} />
              <div>
                <p className="font-medium">
                  {isExpired() ? 'Contract Expired' : 'Contract Expiring Soon'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isExpired() 
                    ? `This contract expired on ${new Date(contract.endDate).toLocaleDateString()}`
                    : `This contract expires on ${new Date(contract.endDate).toLocaleDateString()}`
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="terms">Terms & Conditions</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contract Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Contract Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium">Type</p>
                  <Badge variant="outline" className="mt-1">
                    {contract.type}
                  </Badge>
                </div>
                
                <div>
                  <p className="font-medium">Supplier</p>
                  <Link href={`/suppliers/${supplierId}`} className="text-blue-600 hover:underline">
                    {supplier?.name}
                  </Link>
                </div>
                
                <div>
                  <p className="font-medium">Start Date</p>
                  <p className="text-muted-foreground">
                    {new Date(contract.startDate).toLocaleDateString()}
                  </p>
                </div>
                
                <div>
                  <p className="font-medium">End Date</p>
                  <p className={`${
                    isExpired() ? 'text-red-600' :
                    isExpiringSoon() ? 'text-yellow-600' :
                    'text-muted-foreground'
                  }`}>
                    {new Date(contract.endDate).toLocaleDateString()}
                  </p>
                </div>
                
                {contract.autoRenewal && (
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Auto-renewal enabled</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Financial Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Financial Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contract.commissionRate && (
                  <div>
                    <p className="font-medium">Commission Rate</p>
                    <p className="text-2xl font-bold">{contract.commissionRate}%</p>
                  </div>
                )}
                
                {contract.markupPercentage && (
                  <div>
                    <p className="font-medium">Markup Percentage</p>
                    <p className="text-2xl font-bold">{contract.markupPercentage}%</p>
                  </div>
                )}
                
                {contract.minimumGuarantee && (
                  <div>
                    <p className="font-medium">Minimum Guarantee</p>
                    <p className="text-2xl font-bold">
                      ${contract.minimumGuarantee.toLocaleString()} {contract.currency}
                    </p>
                  </div>
                )}
                
                <div>
                  <p className="font-medium">Payment Terms</p>
                  <p className="text-muted-foreground">{contract.paymentTerms}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{contract.description}</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="terms" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Special Conditions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Special Conditions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {contract.specialConditions.map((condition, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{condition}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Penalties */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Penalties
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {contract.penalties.map((penalty, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{penalty}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Bonuses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Bonuses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {contract.bonuses.map((bonus, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{bonus}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Performance Targets
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contract.performanceTargets.map((target, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{target.metric}</h4>
                      <Badge variant="outline">{target.period}</Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold">{target.target}</span>
                      <span className="text-sm text-muted-foreground">{target.unit}</span>
                    </div>
                    <Progress value={75} className="mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">Current: 75% of target</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Financial analytics coming soon...</p>
                <p className="text-sm">This will show payment history, revenue tracking, and financial performance</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Contract Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {contract.attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{attachment.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Uploaded {new Date(attachment.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
