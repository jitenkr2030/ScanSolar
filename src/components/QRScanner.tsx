'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import RealTimeSensor from './RealTimeSensor'
import { 
  QrCode, 
  Camera, 
  Search, 
  MapPin, 
  Calendar, 
  Zap, 
  Battery, 
  Thermometer,
  Sun,
  AlertTriangle,
  CheckCircle,
  Clock,
  Wrench,
  FileText,
  Plus
} from 'lucide-react'

interface PanelDetails {
  id: string
  qrCode: string
  serialNumber?: string
  model?: string
  installDate?: string
  warrantyExpiry?: string
  status: 'ACTIVE' | 'MAINTENANCE' | 'OFFLINE' | 'FAULTY'
  locationX?: number
  locationY?: number
  site: {
    id: string
    name: string
    address?: string
    type: 'RESIDENTIAL' | 'COMMERCIAL' | 'INDUSTRIAL'
    client: {
      name: string
      email: string
      phone?: string
    }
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
  maintenance: Array<{
    id: string
    type: string
    description?: string
    status: string
    scheduledAt?: string
    completedAt?: string
    notes?: string
  }>
  alerts: Array<{
    type: string
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
    title: string
    message: string
  }>
}

interface QRScannerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function QRScanner({ open, onOpenChange }: QRScannerProps) {
  const [scanMode, setScanMode] = useState<'camera' | 'manual'>('camera')
  const [manualCode, setManualCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [panelDetails, setPanelDetails] = useState<PanelDetails | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleManualSearch = async () => {
    if (!manualCode.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/panels/qr/${manualCode.trim()}`)
      if (response.ok) {
        const data = await response.json()
        setPanelDetails(data)
      } else {
        setError('Panel not found. Please check the QR code and try again.')
      }
    } catch (err) {
      setError('Failed to fetch panel details. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const simulateQRScan = () => {
    setLoading(true)
    setError(null)
    
    // Simulate QR scan with mock data
    setTimeout(() => {
      const mockPanel: PanelDetails = {
        id: '1',
        qrCode: 'SP-001-RES',
        serialNumber: 'SN2024001',
        model: 'SunPower X22-360',
        installDate: '2024-01-15',
        warrantyExpiry: '2034-01-15',
        status: 'ACTIVE',
        locationX: 10.5,
        locationY: 20.3,
        site: {
          id: 'site1',
          name: 'Residential - Oak Street',
          address: '123 Oak Street, San Francisco, CA',
          type: 'RESIDENTIAL',
          client: {
            name: 'John Doe',
            email: 'john.doe@example.com',
            phone: '+1-555-0123'
          }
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
        maintenance: [
          {
            id: 'maint1',
            type: 'CLEANING',
            description: 'Routine panel cleaning and inspection',
            status: 'COMPLETED',
            scheduledAt: '2024-01-10',
            completedAt: '2024-01-10',
            notes: 'Panels cleaned, all connections checked'
          },
          {
            id: 'maint2',
            type: 'INSPECTION',
            description: 'Quarterly performance inspection',
            status: 'SCHEDULED',
            scheduledAt: '2024-04-15',
            notes: 'Next quarterly inspection scheduled'
          }
        ],
        alerts: []
      }
      
      setPanelDetails(mockPanel)
      setLoading(false)
    }, 1500)
  }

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

  const getMaintenanceStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'SCHEDULED': return <Clock className="h-4 w-4 text-blue-600" />
      case 'IN_PROGRESS': return <Wrench className="h-4 w-4 text-yellow-600" />
      default: return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    if (score >= 40) return 'text-orange-600'
    return 'text-red-600'
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <QrCode className="h-5 w-5" />
            <span>Panel Scanner</span>
          </DialogTitle>
          <DialogDescription>
            Scan a QR code or manually enter a panel code to view details
          </DialogDescription>
        </DialogHeader>

        {!panelDetails ? (
          <div className="space-y-6">
            {/* Scan Mode Selection */}
            <Tabs value={scanMode} onValueChange={(value) => setScanMode(value as 'camera' | 'manual')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="camera" className="flex items-center space-x-2">
                  <Camera className="h-4 w-4" />
                  <span>Camera Scan</span>
                </TabsTrigger>
                <TabsTrigger value="manual" className="flex items-center space-x-2">
                  <Search className="h-4 w-4" />
                  <span>Manual Entry</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="camera" className="space-y-4">
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center">
                  <Camera className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">Camera QR Scanner</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Position the QR code within the camera view to scan
                  </p>
                  <Button onClick={simulateQRScan} disabled={loading}>
                    {loading ? 'Scanning...' : 'Simulate QR Scan'}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="manual" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="manual-code">Panel QR Code</Label>
                    <Input
                      id="manual-code"
                      placeholder="Enter panel QR code (e.g., SP-001-RES)"
                      value={manualCode}
                      onChange={(e) => setManualCode(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleManualSearch()}
                    />
                  </div>
                  <Button onClick={handleManualSearch} disabled={loading || !manualCode.trim()}>
                    <Search className="h-4 w-4 mr-2" />
                    {loading ? 'Searching...' : 'Search Panel'}
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Panel Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(panelDetails.status)}`}></div>
                <div>
                  <h3 className="text-xl font-bold">{panelDetails.qrCode}</h3>
                  <p className="text-sm text-muted-foreground">{panelDetails.model}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={getStatusVariant(panelDetails.status)}>
                  {panelDetails.status}
                </Badge>
                <Button variant="outline" size="sm" onClick={() => setPanelDetails(null)}>
                  Scan Another
                </Button>
              </div>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="sensors">Sensor Data</TabsTrigger>
                <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
                <TabsTrigger value="actions">Actions</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Location</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{panelDetails.site.name}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{panelDetails.site.address}</p>
                        <p className="text-xs text-muted-foreground">
                          Client: {panelDetails.site.client.name}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Health Score</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className={`text-2xl font-bold ${getHealthScoreColor(panelDetails.healthScore)}`}>
                            {panelDetails.healthScore}%
                          </span>
                        </div>
                        <Progress value={panelDetails.healthScore} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Installation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">
                            {panelDetails.installDate ? new Date(panelDetails.installDate).toLocaleDateString() : 'N/A'}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Serial: {panelDetails.serialNumber || 'N/A'}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Warranty</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">
                            {panelDetails.warrantyExpiry ? new Date(panelDetails.warrantyExpiry).toLocaleDateString() : 'N/A'}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="sensors" className="space-y-4">
                <RealTimeSensor panelId={panelDetails.id} panelName={panelDetails.qrCode} />
              </TabsContent>

              <TabsContent value="maintenance" className="space-y-4">
                <div className="space-y-3">
                  {panelDetails.maintenance.map((record) => (
                    <Card key={record.id}>
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {getMaintenanceStatusIcon(record.status)}
                            <div>
                              <p className="font-medium">{record.type}</p>
                              <p className="text-sm text-muted-foreground">{record.description}</p>
                              {record.notes && (
                                <p className="text-xs text-muted-foreground mt-1">{record.notes}</p>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">
                              {record.scheduledAt && new Date(record.scheduledAt).toLocaleDateString()}
                            </p>
                            <Badge variant="outline" className="text-xs">
                              {record.status}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="actions" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button className="h-20 flex-col space-y-2">
                    <Wrench className="h-6 w-6" />
                    <span>Log Maintenance</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <Calendar className="h-6 w-6" />
                    <span>Schedule Service</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <AlertTriangle className="h-6 w-6" />
                    <span>Report Issue</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <FileText className="h-6 w-6" />
                    <span>View History</span>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}