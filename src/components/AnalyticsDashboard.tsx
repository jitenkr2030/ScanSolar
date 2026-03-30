'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Sun, 
  DollarSign, 
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChartIcon,
  Activity
} from 'lucide-react'

interface AnalyticsData {
  energyProduction: {
    daily: Array<{ date: string; energy: number; revenue: number }>
    monthly: Array<{ month: string; energy: number; revenue: number }>
    yearly: Array<{ year: string; energy: number; revenue: number }>
  }
  performance: {
    bySite: Array<{ name: string; efficiency: number; output: number; healthScore: number }>
    byPanelType: Array<{ type: string; count: number; avgEfficiency: number }>
    statusDistribution: Array<{ status: string; count: number; percentage: number }>
  }
  maintenance: {
    costs: Array<{ month: string; cost: number; type: string }>
    types: Array<{ type: string; count: number; avgCost: number }>
    schedule: Array<{ week: string; planned: number; completed: number }>
  }
  environmental: {
    co2Saved: number
    treesEquivalent: number
    energyServed: number
  }
}

interface AnalyticsDashboardProps {
  siteId?: string
}

export default function AnalyticsDashboard({ siteId }: AnalyticsDashboardProps) {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d')
  const [reportType, setReportType] = useState<'energy' | 'performance' | 'maintenance' | 'financial'>('energy')

  // Mock analytics data
  useEffect(() => {
    const mockData: AnalyticsData = {
      energyProduction: {
        daily: [
          { date: '2024-03-25', energy: 245.6, revenue: 36.84 },
          { date: '2024-03-26', energy: 267.2, revenue: 40.08 },
          { date: '2024-03-27', energy: 289.4, revenue: 43.41 },
          { date: '2024-03-28', energy: 198.3, revenue: 29.75 },
          { date: '2024-03-29', energy: 312.7, revenue: 46.91 },
          { date: '2024-03-30', energy: 298.1, revenue: 44.72 },
          { date: '2024-03-31', energy: 276.9, revenue: 41.54 }
        ],
        monthly: [
          { month: 'Jan', energy: 7850, revenue: 1177.50 },
          { month: 'Feb', energy: 7240, revenue: 1086.00 },
          { month: 'Mar', energy: 8320, revenue: 1248.00 }
        ],
        yearly: [
          { year: '2022', energy: 89450, revenue: 13417.50 },
          { year: '2023', energy: 92380, revenue: 13857.00 },
          { year: '2024', energy: 23410, revenue: 3511.50 }
        ]
      },
      performance: {
        bySite: [
          { name: 'Residential - Oak Street', efficiency: 92, output: 354.2, healthScore: 92 },
          { name: 'Commercial - Tech Park', efficiency: 88, output: 370.4, healthScore: 88 },
          { name: 'Industrial - Solar Farm', efficiency: 45, output: 89.6, healthScore: 25 }
        ],
        byPanelType: [
          { type: 'SunPower X22-360', count: 2, avgEfficiency: 90 },
          { type: 'LG Neon R 380', count: 1, avgEfficiency: 88 },
          { type: 'Canadian Solar 400W', count: 1, avgEfficiency: 25 }
        ],
        statusDistribution: [
          { status: 'ACTIVE', count: 2, percentage: 50 },
          { status: 'MAINTENANCE', count: 1, percentage: 25 },
          { status: 'FAULTY', count: 1, percentage: 25 }
        ]
      },
      maintenance: {
        costs: [
          { month: 'Jan', cost: 150, type: 'CLEANING' },
          { month: 'Feb', cost: 0, type: 'INSPECTION' },
          { month: 'Mar', cost: 280, type: 'REPAIR' }
        ],
        types: [
          { type: 'CLEANING', count: 3, avgCost: 120 },
          { type: 'INSPECTION', count: 2, avgCost: 80 },
          { type: 'REPAIR', count: 1, avgCost: 280 }
        ],
        schedule: [
          { week: 'W13', planned: 2, completed: 2 },
          { week: 'W14', planned: 3, completed: 1 },
          { week: 'W15', planned: 1, completed: 0 }
        ]
      },
      environmental: {
        co2Saved: 12450,
        treesEquivalent: 567,
        energyServed: 89
      }
    }

    setTimeout(() => {
      setData(mockData)
      setLoading(false)
    }, 1000)
  }, [siteId, timeRange])

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  const exportReport = () => {
    // Mock export functionality
    alert('Report exported successfully! (In production, this would download a PDF/Excel file)')
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded"></div>
            ))}
          </div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>Analytics & Reports</span>
          </h3>
          <p className="text-sm text-muted-foreground">
            Comprehensive insights and performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={timeRange} onValueChange={(value: any) => setTimeRange(value)}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={exportReport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Energy</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data.energyProduction.daily.reduce((sum, d) => sum + d.energy, 0).toFixed(1)} kWh
            </div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
              +12.5% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${data.energyProduction.daily.reduce((sum, d) => sum + d.revenue, 0).toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
              +12.5% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Efficiency</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(data.performance.bySite.reduce((sum, s) => sum + s.efficiency, 0) / data.performance.bySite.length)}%
            </div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingDown className="h-3 w-3 mr-1 text-red-600" />
              -2.1% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Saved</CardTitle>
            <Sun className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.environmental.co2Saved.toLocaleString()} kg</div>
            <p className="text-xs text-muted-foreground">
              ~{data.environmental.treesEquivalent} trees equivalent
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs value={reportType} onValueChange={(value: any) => setReportType(value)}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="energy">Energy Production</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
        </TabsList>

        <TabsContent value="energy" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Energy Production</CardTitle>
                <CardDescription>kWh generated per day</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={data.energyProduction.daily}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="energy" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Daily Revenue</CardTitle>
                <CardDescription>Revenue generated per day</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.energyProduction.daily}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="revenue" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Site Performance</CardTitle>
                <CardDescription>Efficiency by location</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.performance.bySite}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="efficiency" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Panel Status Distribution</CardTitle>
                <CardDescription>Current status of all panels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.performance.statusDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ status, percentage }) => `${status}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {data.performance.statusDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Maintenance Costs</CardTitle>
                <CardDescription>Monthly maintenance expenses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.maintenance.costs}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="cost" fill="#ff7300" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Maintenance Types</CardTitle>
                <CardDescription>Distribution by maintenance type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.maintenance.types}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ type, count }) => `${type}: ${count}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {data.maintenance.types.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue vs Costs</CardTitle>
                <CardDescription>Monthly financial overview</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.energyProduction.monthly.map((month, index) => ({
                    month: month.month,
                    revenue: month.revenue,
                    cost: data.maintenance.costs[index]?.cost || 0,
                    profit: month.revenue - (data.maintenance.costs[index]?.cost || 0)
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#82ca9d" strokeWidth={2} />
                    <Line type="monotone" dataKey="cost" stroke="#ff7300" strokeWidth={2} />
                    <Line type="monotone" dataKey="profit" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>ROI Calculation</CardTitle>
                <CardDescription>Return on investment metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold text-green-600">
                      ${data.energyProduction.monthly.reduce((sum, m) => sum + m.revenue, 0).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Costs</p>
                    <p className="text-2xl font-bold text-red-600">
                      ${data.maintenance.costs.reduce((sum, m) => sum + m.cost, 0).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Net Profit</p>
                    <p className="text-2xl font-bold text-blue-600">
                      ${(data.energyProduction.monthly.reduce((sum, m) => sum + m.revenue, 0) - 
                        data.maintenance.costs.reduce((sum, m) => sum + m.cost, 0)).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Profit Margin</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {((data.energyProduction.monthly.reduce((sum, m) => sum + m.revenue, 0) - 
                        data.maintenance.costs.reduce((sum, m) => sum + m.cost, 0)) / 
                        data.energyProduction.monthly.reduce((sum, m) => sum + m.revenue, 0) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}