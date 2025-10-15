'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  BarChart3,
  Target,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { mockAvailability, getAvailabilityStatus } from '@/lib/mock-data';

interface ForecastData {
  date: string;
  predictedUtilization: number;
  confidenceLevel: number;
  recommendedAction: string;
  riskLevel: 'low' | 'medium' | 'high';
}

interface AvailabilityForecastingProps {
  parentProductId?: string;
  variantIds?: string[];
}

export function AvailabilityForecasting({ parentProductId, variantIds }: AvailabilityForecastingProps) {
  const [forecastPeriod, setForecastPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedMetric, setSelectedMetric] = useState<'utilization' | 'demand' | 'revenue'>('utilization');

  // Mock forecasting algorithm - in real app this would use ML models
  const generateForecast = useMemo((): ForecastData[] => {
    const forecastData: ForecastData[] = [];
    const today = new Date();
    
    // Generate forecast for next 30 days
    for (let i = 1; i <= 30; i++) {
      const forecastDate = new Date(today);
      forecastDate.setDate(today.getDate() + i);
      const dateStr = forecastDate.toISOString().split('T')[0];
      
      // Mock prediction algorithm based on historical patterns
      const dayOfWeek = forecastDate.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isHoliday = Math.random() < 0.1; // 10% chance of holiday
      
      // Base utilization prediction
      let baseUtilization = isWeekend ? 75 + Math.random() * 20 : 60 + Math.random() * 25;
      if (isHoliday) baseUtilization += 15;
      
      // Add some seasonality (higher in summer months)
      const month = forecastDate.getMonth();
      if (month >= 5 && month <= 8) baseUtilization += 10;
      
      const predictedUtilization = Math.min(95, Math.max(5, baseUtilization));
      const confidenceLevel = 85 + Math.random() * 10; // 85-95% confidence
      
      let recommendedAction = '';
      let riskLevel: 'low' | 'medium' | 'high' = 'low';
      
      if (predictedUtilization > 90) {
        recommendedAction = 'Increase allocation or raise prices';
        riskLevel = 'high';
      } else if (predictedUtilization > 75) {
        recommendedAction = 'Monitor closely, consider small allocation increase';
        riskLevel = 'medium';
      } else if (predictedUtilization < 30) {
        recommendedAction = 'Consider promotional pricing or marketing';
        riskLevel = 'medium';
      } else {
        recommendedAction = 'Current allocation appears optimal';
        riskLevel = 'low';
      }
      
      forecastData.push({
        date: dateStr,
        predictedUtilization,
        confidenceLevel,
        recommendedAction,
        riskLevel
      });
    }
    
    return forecastData;
  }, [forecastPeriod]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization > 90) return 'text-red-600';
    if (utilization > 75) return 'text-amber-600';
    if (utilization > 50) return 'text-blue-600';
    return 'text-green-600';
  };

  const averageUtilization = generateForecast.reduce((sum, day) => sum + day.predictedUtilization, 0) / generateForecast.length;
  const highRiskDays = generateForecast.filter(day => day.riskLevel === 'high').length;
  const lowUtilizationDays = generateForecast.filter(day => day.predictedUtilization < 40).length;

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Availability Forecasting</h3>
          <p className="text-sm text-muted-foreground">
            AI-powered predictions for the next 30 days
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={forecastPeriod} onValueChange={(value: any) => setForecastPeriod(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 days</SelectItem>
              <SelectItem value="30d">30 days</SelectItem>
              <SelectItem value="90d">90 days</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedMetric} onValueChange={(value: any) => setSelectedMetric(value)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="utilization">Utilization</SelectItem>
              <SelectItem value="demand">Demand</SelectItem>
              <SelectItem value="revenue">Revenue</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Forecast Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Utilization</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getUtilizationColor(averageUtilization)}`}>
              {averageUtilization.toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">
              Next 30 days forecast
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk Days</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{highRiskDays}</div>
            <div className="text-xs text-muted-foreground">
              Days with &gt;90% utilization
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Utilization</CardTitle>
            <TrendingDown className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{lowUtilizationDays}</div>
            <div className="text-xs text-muted-foreground">
              Days with &lt;40% utilization
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Forecast Details */}
      <Tabs value={selectedMetric} onValueChange={(value: any) => setSelectedMetric(value)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="utilization">Utilization Forecast</TabsTrigger>
          <TabsTrigger value="demand">Demand Patterns</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Projections</TabsTrigger>
        </TabsList>

        <TabsContent value="utilization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Utilization Forecast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {generateForecast.map((day, index) => (
                  <div key={day.date} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-medium w-24">
                        {new Date(day.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          weekday: 'short'
                        })}
                      </div>
                      <div className={`font-bold ${getUtilizationColor(day.predictedUtilization)}`}>
                        {day.predictedUtilization.toFixed(1)}%
                      </div>
                      <Badge className={getRiskColor(day.riskLevel)}>
                        {day.riskLevel} risk
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-xs text-muted-foreground w-48 text-right">
                        {day.recommendedAction}
                      </div>
                      <div className="text-xs text-muted-foreground w-12 text-right">
                        {day.confidenceLevel.toFixed(0)}% confidence
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demand" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Demand Pattern Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Demand pattern analysis coming soon...</p>
                <p className="text-sm">This will show historical demand trends and seasonality</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Projections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Revenue forecasting coming soon...</p>
                <p className="text-sm">This will project revenue based on utilization forecasts</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            AI Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {highRiskDays > 0 && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="text-sm font-medium text-red-800">High Demand Alert</div>
                <div className="text-xs text-red-600">
                  {highRiskDays} days predicted with &gt;90% utilization. Consider increasing allocations or implementing dynamic pricing.
                </div>
              </div>
            )}
            
            {lowUtilizationDays > 5 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="text-sm font-medium text-amber-800">Low Utilization Warning</div>
                <div className="text-xs text-amber-600">
                  {lowUtilizationDays} days predicted with &lt;40% utilization. Consider promotional campaigns or price adjustments.
                </div>
              </div>
            )}
            
            {averageUtilization > 75 && averageUtilization < 90 && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="text-sm font-medium text-green-800">Optimal Performance</div>
                <div className="text-xs text-green-600">
                  Current allocations appear well-balanced with {averageUtilization.toFixed(1)}% average utilization.
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
