'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Wrench, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Plus,
  Search,
  Filter,
  Camera
} from 'lucide-react'

interface MaintenanceRecord {
  id: string
  panelId: string
  panelQrCode: string
  type: 'CLEANING' | 'INSPECTION' | 'REPAIR' | 'REPLACEMENT' | 'INVERTER_CHECK'
  description?: string
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  scheduledAt?: string
  completedAt?: string
  technicianId?: string
  technicianName?: string
  notes?: string
  createdAt: string
  panel: {
    site: {
      name: string
      address?: string
    }
  }
}

interface MaintenanceLoggerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  panelId?: string
  panelQrCode?: string
}

export default function MaintenanceLogger({ open, onOpenChange, panelId, panelQrCode }: MaintenanceLoggerProps) {
  const [activeTab, setActiveTab] = useState<'log' | 'history'>('log')
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  
  // Form state
  const [formData, setFormData] = useState({
    type: '',
    description: '',
    scheduledAt: '',
    notes: '',
    panelQrCode: panelQrCode || ''
  })

  // Mock maintenance history
  const maintenanceHistory: MaintenanceRecord[] = [
    {
      id: '1',
      panelId: '1',
      panelQrCode: 'SP-001-RES',
      type: 'CLEANING',
      description: 'Routine panel cleaning and inspection',
      status: 'COMPLETED',
      scheduledAt: '2024-01-10T09:00:00Z',
      completedAt: '2024-01-10T11:30:00Z',
      technicianName: 'John Smith',
      notes: 'Panels cleaned with deionized water, all connections checked and tightened. No issues found.',
      createdAt: '2024-01-10T08:30:00Z',
      panel: {
        site: {
          name: 'Residential - Oak Street',
          address: '123 Oak Street, San Francisco, CA'
        }
      }
    },
    {
      id: '2',
      panelId: '1',
      panelQrCode: 'SP-001-RES',
      type: 'INSPECTION',
      description: 'Quarterly performance inspection',
      status: 'SCHEDULED',
      scheduledAt: '2024-04-15T10:00:00Z',
      technicianName: 'Sarah Johnson',
      notes: 'Scheduled quarterly inspection to check for any degradation or damage.',
      createdAt: '2024-01-15T14:20:00Z',
      panel: {
        site: {
          name: 'Residential - Oak Street',
          address: '123 Oak Street, San Francisco, CA'
        }
      }
    },
    {
      id: '3',
      panelId: '2',
      panelQrCode: 'SP-002-COM',
      type: 'REPAIR',
      description: 'Replace damaged junction box',
      status: 'IN_PROGRESS',
      scheduledAt: '2024-03-20T13:00:00Z',
      technicianName: 'Mike Davis',
      notes: 'Junction box showing signs of water ingress. Replacement parts ordered.',
      createdAt: '2024-03-19T16:45:00Z',
      panel: {
        site: {
          name: 'Commercial - Tech Park',
          address: '456 Tech Park Drive, Palo Alto, CA'
        }
      }
    }
  ]

  const filteredHistory = maintenanceHistory.filter(record => {
    const matchesSearch = record.panelQrCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.technicianName?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter
    const matchesType = typeFilter === 'all' || record.type === typeFilter
    
    return matchesSearch && matchesStatus && matchesType
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Reset form
      setFormData({
        type: '',
        description: '',
        scheduledAt: '',
        notes: '',
        panelQrCode: panelQrCode || ''
      })
      
      // Show success message (in real app, this would be a toast)
      alert('Maintenance logged successfully!')
      onOpenChange(false)
    } catch (error) {
      alert('Failed to log maintenance. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-500'
      case 'SCHEDULED': return 'bg-blue-500'
      case 'IN_PROGRESS': return 'bg-yellow-500'
      case 'CANCELLED': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'default'
      case 'SCHEDULED': return 'secondary'
      case 'IN_PROGRESS': return 'outline'
      case 'CANCELLED': return 'destructive'
      default: return 'outline'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'CLEANING': return <Wrench className="h-4 w-4" />
      case 'INSPECTION': return <Search className="h-4 w-4" />
      case 'REPAIR': return <AlertTriangle className="h-4 w-4" />
      case 'REPLACEMENT': return <Plus className="h-4 w-4" />
      case 'INVERTER_CHECK': return <CheckCircle className="h-4 w-4" />
      default: return <Wrench className="h-4 w-4" />
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Wrench className="h-5 w-5" />
            <span>Maintenance Logger</span>
          </DialogTitle>
          <DialogDescription>
            Log maintenance activities and view service history
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-muted p-1 rounded-lg">
            <Button
              variant={activeTab === 'log' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('log')}
              className="flex-1"
            >
              <Plus className="h-4 w-4 mr-2" />
              Log Maintenance
            </Button>
            <Button
              variant={activeTab === 'history' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('history')}
              className="flex-1"
            >
              <Clock className="h-4 w-4 mr-2" />
              Service History
            </Button>
          </div>

          {activeTab === 'log' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="panelQrCode">Panel QR Code</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="panelQrCode"
                      placeholder="Enter panel QR code"
                      value={formData.panelQrCode}
                      onChange={(e) => setFormData(prev => ({ ...prev, panelQrCode: e.target.value }))}
                      required
                    />
                    <Button type="button" variant="outline" size="icon">
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="type">Maintenance Type</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select maintenance type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CLEANING">Cleaning</SelectItem>
                      <SelectItem value="INSPECTION">Inspection</SelectItem>
                      <SelectItem value="REPAIR">Repair</SelectItem>
                      <SelectItem value="REPLACEMENT">Replacement</SelectItem>
                      <SelectItem value="INVERTER_CHECK">Inverter Check</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="scheduledAt">Scheduled Date & Time</Label>
                  <Input
                    id="scheduledAt"
                    type="datetime-local"
                    value={formData.scheduledAt}
                    onChange={(e) => setFormData(prev => ({ ...prev, scheduledAt: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="Brief description of the maintenance"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Detailed notes about the maintenance activity..."
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Logging...' : 'Log Maintenance'}
                </Button>
              </div>
            </form>
          )}

          {activeTab === 'history' && (
            <div className="space-y-4">
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by panel, description, or technician..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                    <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                    <SelectItem value="COMPLETED">Completed</SelectItem>
                    <SelectItem value="CANCELLED">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full sm:w-[150px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="CLEANING">Cleaning</SelectItem>
                    <SelectItem value="INSPECTION">Inspection</SelectItem>
                    <SelectItem value="REPAIR">Repair</SelectItem>
                    <SelectItem value="REPLACEMENT">Replacement</SelectItem>
                    <SelectItem value="INVERTER_CHECK">Inverter Check</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Maintenance Records */}
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {filteredHistory.map((record) => (
                    <Card key={record.id}>
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              {getTypeIcon(record.type)}
                              <div>
                                <p className="font-medium">{record.type}</p>
                                <p className="text-sm text-muted-foreground">{record.panelQrCode}</p>
                              </div>
                              <Badge variant={getStatusVariant(record.status)}>
                                {record.status}
                              </Badge>
                            </div>
                            
                            {record.description && (
                              <p className="text-sm mb-2">{record.description}</p>
                            )}
                            
                            <div className="text-xs text-muted-foreground space-y-1">
                              <p>📍 {record.panel.site.name}</p>
                              {record.scheduledAt && (
                                <p>📅 Scheduled: {new Date(record.scheduledAt).toLocaleString()}</p>
                              )}
                              {record.completedAt && (
                                <p>✅ Completed: {new Date(record.completedAt).toLocaleString()}</p>
                              )}
                              {record.technicianName && (
                                <p>👤 Technician: {record.technicianName}</p>
                              )}
                            </div>
                            
                            {record.notes && (
                              <div className="mt-2 p-2 bg-muted rounded text-sm">
                                <p className="font-medium mb-1">Notes:</p>
                                <p className="text-muted-foreground">{record.notes}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>

              {filteredHistory.length === 0 && (
                <div className="text-center py-8">
                  <Wrench className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-muted-foreground">No maintenance records found</h3>
                  <p className="text-sm text-muted-foreground">Try adjusting your search or filters.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}