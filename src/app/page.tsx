'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import QRScanner from '@/components/QRScanner'
import MaintenanceLogger from '@/components/MaintenanceLogger'
import RealTimeSensor from '@/components/RealTimeSensor'
import PredictiveMaintenance from '@/components/PredictiveMaintenance'
import AnalyticsDashboard from '@/components/AnalyticsDashboard'
import {
  Battery,
  Zap,
  Thermometer,
  Sun,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  QrCode,
  MapPin,
  Calendar,
  Users,
  Wrench
} from 'lucide-react'

interface PanelData {
  id: string
  qrCode: string
  serialNumber?: string
  model?: string
  status: 'ACTIVE' | 'MAINTENANCE' | 'OFFLINE' | 'FAULTY'
  locationX?: number
  locationY?: number
  site: {
    id: string
    name: string
    address?: string
    type: 'RESIDENTIAL' | 'COMMERCIAL' | 'INDUSTRIAL'
  }
  latestSensorData?: {
    voltage: number
    current: number
    powerOutput: number
    temperature: number
    sunlightIntensity?: number
    timestamp: string
  }
  healthScore: number
  alerts: Array<{
    type: string
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
    title: string
    message: string
  }>
}

export default function ScanSolarDashboard() {
  const [panels, setPanels] = useState<PanelData[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSite, setSelectedSite] = useState<string>('all')
  const [qrScannerOpen, setQrScannerOpen] = useState(false)
  const [maintenanceLoggerOpen, setMaintenanceLoggerOpen] = useState(false)
  const [selectedPanel, setSelectedPanel] = useState<PanelData | null>(null)
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'predictions'>('overview')

  // Mock data for demonstration
  useEffect(() => {
    const mockPanels: PanelData[] = [
      {
        id: '1',
        qrCode: 'SP-001-RES',
        serialNumber: 'SN2024001',
        model: 'SunPower X22-360',
        status: 'ACTIVE',
        locationX: 10.5,
        locationY: 20.3,
        site: {
          id: 'site1',
          name: 'Residential - Oak Street',
          address: '123 Oak Street, San Francisco, CA',
          type: 'RESIDENTIAL'
        },
        latestSensorData: {
          voltage: 38.5,
          current: 9.2,
          powerOutput: 354.2,
          temperature: 42.3,
          sunlightIntensity: 850,
          timestamp: new Date().toISOString()
        },
        healthScore: 92,
        alerts: []
      },
      {
        id: '2',
        qrCode: 'SP-002-COM',
        serialNumber: 'SN2024002',
        model: 'LG Neon R 380',
        status: 'ACTIVE',
        locationX: 15.2,
        locationY: 25.7,
        site: {
          id: 'site2',
          name: 'Commercial - Tech Park',
          address: '456 Tech Park Drive, Palo Alto, CA',
          type: 'COMMERCIAL'
        },
        latestSensorData: {
          voltage: 37.8,
          current: 9.8,
          powerOutput: 370.4,
          temperature: 45.1,
          sunlightIntensity: 920,
          timestamp: new Date().toISOString()
        },
        healthScore: 88,
        alerts: [
          {
            type: 'LOW_EFFICIENCY',
            severity: 'MEDIUM',
            title: 'Reduced Efficiency',
            message: 'Panel efficiency is 12% below optimal range'
          }
        ]
      },
      {
        id: '3',
        qrCode: 'SP-003-RES',
        serialNumber: 'SN2024003',
        model: 'SunPower X22-360',
        status: 'MAINTENANCE',
        locationX: 8.7,
        locationY: 18.9,
        site: {
          id: 'site1',
          name: 'Residential - Oak Street',
          address: '123 Oak Street, San Francisco, CA',
          type: 'RESIDENTIAL'
        },
        latestSensorData: {
          voltage: 0,
          current: 0,
          powerOutput: 0,
          temperature: 28.5,
          sunlightIntensity: 780,
          timestamp: new Date().toISOString()
        },
        healthScore: 65,
        alerts: [
          {
            type: 'MAINTENANCE_REMINDER',
            severity: 'HIGH',
            title: 'Scheduled Maintenance',
            message: 'Cleaning and inspection scheduled for tomorrow'
          }
        ]
      },
      {
        id: '4',
        qrCode: 'SP-004-IND',
        serialNumber: 'SN2024004',
        model: 'Canadian Solar 400W',
        status: 'FAULTY',
        locationX: 22.1,
        locationY: 35.4,
        site: {
          id: 'site3',
          name: 'Industrial - Solar Farm',
          address: '789 Solar Farm Road, Fresno, CA',
          type: 'INDUSTRIAL'
        },
        latestSensorData: {
          voltage: 12.3,
          current: 2.1,
          powerOutput: 25.8,
          temperature: 38.9,
          sunlightIntensity: 650,
          timestamp: new Date().toISOString()
        },
        healthScore: 25,
        alerts: [
          {
            type: 'PANEL_FAULT',
            severity: 'CRITICAL',
            title: 'Panel Fault Detected',
            message: 'Significant power output drop detected - immediate inspection required'
          }
        ]
      }
    ]

    setTimeout(() => {
      setPanels(mockPanels)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-500'
      case 'MAINTENANCE': return 'bg-yellow-500'
      case 'OFFLINE': return 'bg-gray-500'
      case 'FAULTY': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'default'
      case 'MAINTENANCE': return 'secondary'
      case 'OFFLINE': return 'outline'
      case 'FAULTY': return 'destructive'
      default: return 'outline'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'text-blue-600'
      case 'MEDIUM': return 'text-yellow-600'
      case 'HIGH': return 'text-orange-600'
      case 'CRITICAL': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    if (score >= 40) return 'text-orange-600'
    return 'text-red-600'
  }

  const totalPanels = panels.length
  const activePanels = panels.filter(p => p.status === 'ACTIVE').length
  const averageHealthScore = panels.length > 0 
    ? Math.round(panels.reduce((sum, p) => sum + p.healthScore, 0) / panels.length)
    : 0
  const totalPowerOutput = panels
    .filter(p => p.latestSensorData)
    .reduce((sum, p) => sum + (p.latestSensorData?.powerOutput || 0), 0)

  const filteredPanels = selectedSite === 'all' 
    ? panels 
    : panels.filter(p => p.site.id === selectedSite)

  const uniqueSites = Array.from(new Set(panels.map(p => p.site.id)))

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-64 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary rounded-lg">
                <Sun className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">ScanSolar</h1>
                <p className="text-sm text-muted-foreground">Solar Panel Monitoring & Maintenance</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={() => setQrScannerOpen(true)}>
                <QrCode className="h-4 w-4 mr-2" />
                Scan Panel
              </Button>
              <Button variant="outline" size="sm" onClick={() => setMaintenanceLoggerOpen(true)}>
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Maintenance
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Main Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={(value: any) => setActiveTab(value)} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Panel Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics & Reports</TabsTrigger>
            <TabsTrigger value="predictions">Predictive Maintenance</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Panels</CardTitle>
                  <Sun className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalPanels}</div>
                  <p className="text-xs text-muted-foreground">
                    {activePanels} active
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Power Output</CardTitle>
                  <Zap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalPowerOutput.toFixed(1)} W</div>
                  <p className="text-xs text-muted-foreground">
                    Real-time generation
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Health Score</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${getHealthScoreColor(averageHealthScore)}`}>
                    {averageHealthScore}%
                  </div>
                  <Progress value={averageHealthScore} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">
                    {panels.reduce((sum, p) => sum + p.alerts.length, 0)}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Requires attention
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Site Filter */}
            <div className="mb-6">
              <Tabs value={selectedSite} onValueChange={setSelectedSite}>
                <TabsList>
                  <TabsTrigger value="all">All Sites ({panels.length})</TabsTrigger>
                  {uniqueSites.map(siteId => {
                    const site = panels.find(p => p.site.id === siteId)?.site
                    const sitePanelCount = panels.filter(p => p.site.id === siteId).length
                    return (
                      <TabsTrigger key={siteId} value={siteId}>
                        {site?.name} ({sitePanelCount})
                      </TabsTrigger>
                    )
                  })}
                </TabsList>
              </Tabs>
            </div>

            {/* Panels Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPanels.map((panel) => (
                <Card key={panel.id} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(panel.status)}`}></div>
                        <CardTitle className="text-lg">{panel.qrCode}</CardTitle>
                      </div>
                      <Badge variant={getStatusVariant(panel.status)}>
                        {panel.status}
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{panel.site.name}</span>
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Health Score */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">Health Score</span>
                        <span className={`text-sm font-bold ${getHealthScoreColor(panel.healthScore)}`}>
                          {panel.healthScore}%
                        </span>
                      </div>
                      <Progress value={panel.healthScore} className="h-2" />
                    </div>

                    {/* Sensor Data */}
                    {panel.latestSensorData && (
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center space-x-2">
                          <Zap className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Power</p>
                            <p className="text-sm font-medium">{panel.latestSensorData.powerOutput.toFixed(1)} W</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Battery className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Voltage</p>
                            <p className="text-sm font-medium">{panel.latestSensorData.voltage.toFixed(1)} V</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Thermometer className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Temperature</p>
                            <p className="text-sm font-medium">{panel.latestSensorData.temperature.toFixed(1)}°C</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Sun className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Sunlight</p>
                            <p className="text-sm font-medium">{panel.latestSensorData.sunlightIntensity || 0} W/m²</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Alerts */}
                    {panel.alerts.length > 0 && (
                      <div className="space-y-2">
                        {panel.alerts.map((alert, index) => (
                          <Alert key={index} className="py-2">
                            <AlertTriangle className={`h-4 w-4 ${getSeverityColor(alert.severity)}`} />
                            <AlertDescription className="text-xs">
                              <span className={`font-medium ${getSeverityColor(alert.severity)}`}>
                                {alert.title}
                              </span>
                              <p className="text-muted-foreground mt-1">{alert.message}</p>
                            </AlertDescription>
                          </Alert>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex space-x-2 pt-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1" 
                        onClick={() => {
                          setSelectedPanel(panel)
                          setQrScannerOpen(true)
                        }}
                      >
                        <QrCode className="h-3 w-3 mr-1" />
                        Details
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => {
                          setSelectedPanel(panel)
                          setMaintenanceLoggerOpen(true)
                        }}
                      >
                        <Wrench className="h-3 w-3 mr-1" />
                        Maintenance
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredPanels.length === 0 && (
              <div className="text-center py-12">
                <Sun className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-muted-foreground">No panels found</h3>
                <p className="text-sm text-muted-foreground">Try selecting a different site or add new panels.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>

          <TabsContent value="predictions">
            <PredictiveMaintenance />
          </TabsContent>
        </Tabs>
      </div>

      {/* QR Scanner Dialog */}
      <QRScanner open={qrScannerOpen} onOpenChange={setQrScannerOpen} />
      
      {/* Maintenance Logger Dialog */}
      <MaintenanceLogger 
        open={maintenanceLoggerOpen} 
        onOpenChange={setMaintenanceLoggerOpen}
        panelId={selectedPanel?.id}
        panelQrCode={selectedPanel?.qrCode}
      />
    </div>
  )
}