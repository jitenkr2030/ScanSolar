'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Brain, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Calendar,
  Wrench,
  Activity,
  Zap,
  Thermometer,
  Sun,
  Clock
} from 'lucide-react'

interface Prediction {
  id: string
  panelId: string
  panelQrCode: string
  predictionType: 'EFFICIENCY_DECLINE' | 'TEMPERATURE_ANOMALY' | 'POWER_FLUCTUATION' | 'MAINTENANCE_DUE'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  confidence: number
  predictedIssue: string
  recommendation: string
  estimatedTimeframe: string
  currentMetrics: {
    efficiency: number
    temperature: number
    powerOutput: number
    healthScore: number
  }
  historicalTrend: {
    date: string
    value: number
  }[]
}

interface PredictiveMaintenanceProps {
  siteId?: string
}

export default function PredictiveMaintenance({ siteId }: PredictiveMaintenanceProps) {
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTimeframe, setSelectedTimeframe] = useState<'7d' | '30d' | '90d'>('30d')

  // Mock predictive data
  useEffect(() => {
    const mockPredictions: Prediction[] = [
      {
        id: '1',
        panelId: '2',
        panelQrCode: 'SP-002-COM',
        predictionType: 'EFFICIENCY_DECLINE',
        severity: 'MEDIUM',
        confidence: 87,
        predictedIssue: 'Gradual efficiency decline detected over past 2 weeks',
        recommendation: 'Schedule cleaning and inspection within 7 days. Check for dust accumulation and potential shading issues.',
        estimatedTimeframe: '7-14 days',
        currentMetrics: {
          efficiency: 78,
          temperature: 45.1,
          powerOutput: 370.4,
          healthScore: 88
        },
        historicalTrend: [
          { date: '2024-03-01', value: 95 },
          { date: '2024-03-05', value: 93 },
          { date: '2024-03-10', value: 90 },
          { date: '2024-03-15', value: 87 },
          { date: '2024-03-20', value: 85 },
          { date: '2024-03-25', value: 82 },
          { date: '2024-03-30', value: 78 }
        ]
      },
      {
        id: '2',
        panelId: '4',
        panelQrCode: 'SP-004-IND',
        predictionType: 'POWER_FLUCTUATION',
        severity: 'CRITICAL',
        confidence: 92,
        predictedIssue: 'Severe power output fluctuations indicating potential inverter or connection issues',
        recommendation: 'Immediate inspection required. Check inverter connections and panel wiring. Possible component failure.',
        estimatedTimeframe: '1-3 days',
        currentMetrics: {
          efficiency: 25,
          temperature: 38.9,
          powerOutput: 25.8,
          healthScore: 25
        },
        historicalTrend: [
          { date: '2024-03-01', value: 85 },
          { date: '2024-03-10', value: 72 },
          { date: '2024-03-15', value: 55 },
          { date: '2024-03-20', value: 40 },
          { date: '2024-03-25', value: 30 },
          { date: '2024-03-28', value: 25 }
        ]
      },
      {
        id: '3',
        panelId: '1',
        panelQrCode: 'SP-001-RES',
        predictionType: 'MAINTENANCE_DUE',
        severity: 'LOW',
        confidence: 75,
        predictedIssue: 'Routine maintenance approaching based on usage patterns',
        recommendation: 'Schedule routine cleaning and inspection within next 30 days. Performance is optimal but preventive maintenance recommended.',
        estimatedTimeframe: '30-45 days',
        currentMetrics: {
          efficiency: 92,
          temperature: 42.3,
          powerOutput: 354.2,
          healthScore: 92
        },
        historicalTrend: [
          { date: '2024-03-01', value: 93 },
          { date: '2024-03-10', value: 94 },
          { date: '2024-03-20', value: 93 },
          { date: '2024-03-30', value: 92 }
        ]
      }
    ]

    setTimeout(() => {
      setPredictions(mockPredictions)
      setLoading(false)
    }, 1000)
  }, [siteId, selectedTimeframe])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'text-blue-600'
      case 'MEDIUM': return 'text-yellow-600'
      case 'HIGH': return 'text-orange-600'
      case 'CRITICAL': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'secondary'
      case 'MEDIUM': return 'outline'
      case 'HIGH': return 'default'
      case 'CRITICAL': return 'destructive'
      default: return 'outline'
    }
  }

  const getPredictionIcon = (type: string) => {
    switch (type) {
      case 'EFFICIENCY_DECLINE': return <TrendingDown className="h-5 w-5" />
      case 'TEMPERATURE_ANOMALY': return <Thermometer className="h-5 w-5" />
      case 'POWER_FLUCTUATION': return <Zap className="h-5 w-5" />
      case 'MAINTENANCE_DUE': return <Calendar className="h-5 w-5" />
      default: return <AlertTriangle className="h-5 w-5" />
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600'
    if (confidence >= 75) return 'text-yellow-600'
    return 'text-red-600'
  }

  const filteredPredictions = predictions.filter(p => {
    if (!siteId) return true
    // In real app, filter by site
    return true
  })

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-64 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center space-x-2">
            <Brain className="h-5 w-5" />
            <span>Predictive Maintenance</span>
          </h3>
          <p className="text-sm text-muted-foreground">
            AI-powered predictions and recommendations
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value as '7d' | '30d' | '90d')}
            className="px-3 py-1 border rounded-md text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Predictions</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{predictions.length}</div>
            <p className="text-xs text-muted-foreground">
              Active predictions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {predictions.filter(p => p.severity === 'CRITICAL').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Immediate action required
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Confidence</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {predictions.filter(p => p.confidence >= 90).length}
            </div>
            <p className="text-xs text-muted-foreground">
              &gt;90% confidence
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {predictions.length > 0 
                ? Math.round(predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length)
                : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              Prediction accuracy
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Predictions List */}
      <div className="space-y-4">
        {filteredPredictions.map((prediction) => (
          <Card key={prediction.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${getSeverityColor(prediction.severity)} bg-opacity-10`}>
                    {getPredictionIcon(prediction.predictionType)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{prediction.panelQrCode}</CardTitle>
                    <CardDescription className="flex items-center space-x-2 mt-1">
                      <Badge variant={getSeverityVariant(prediction.severity)}>
                        {prediction.severity}
                      </Badge>
                      <span className="text-xs">
                        {prediction.confidence}% confidence
                      </span>
                    </CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${getConfidenceColor(prediction.confidence)}`}>
                    {prediction.confidence}%
                  </p>
                  <p className="text-xs text-muted-foreground">Confidence</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Prediction Details */}
              <div>
                <h4 className="font-medium mb-2">Predicted Issue</h4>
                <p className="text-sm text-muted-foreground">{prediction.predictedIssue}</p>
              </div>

              {/* Recommendation */}
              <Alert>
                <Wrench className="h-4 w-4" />
                <AlertDescription>
                  <strong>Recommendation:</strong> {prediction.recommendation}
                </AlertDescription>
              </Alert>

              {/* Timeframe */}
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Estimated timeframe: <strong>{prediction.estimatedTimeframe}</strong></span>
              </div>

              {/* Current Metrics */}
              <div>
                <h4 className="font-medium mb-2">Current Metrics</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">
                      {prediction.currentMetrics.efficiency}%
                    </div>
                    <p className="text-xs text-muted-foreground">Efficiency</p>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">
                      {prediction.currentMetrics.powerOutput.toFixed(1)}W
                    </div>
                    <p className="text-xs text-muted-foreground">Power</p>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-600">
                      {prediction.currentMetrics.temperature.toFixed(1)}°C
                    </div>
                    <p className="text-xs text-muted-foreground">Temperature</p>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600">
                      {prediction.currentMetrics.healthScore}%
                    </div>
                    <p className="text-xs text-muted-foreground">Health Score</p>
                  </div>
                </div>
              </div>

              {/* Historical Trend */}
              <div>
                <h4 className="font-medium mb-2">Historical Trend</h4>
                <div className="space-y-2">
                  {prediction.historicalTrend.map((point, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{point.date}</span>
                      <div className="flex items-center space-x-2">
                        <Progress 
                          value={point.value} 
                          className="w-20 h-2" 
                        />
                        <span className="font-medium w-12 text-right">{point.value}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Calendar className="h-3 w-3 mr-1" />
                  Schedule Maintenance
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Activity className="h-3 w-3 mr-1" />
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPredictions.length === 0 && (
        <div className="text-center py-12">
          <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground">No predictions available</h3>
          <p className="text-sm text-muted-foreground">AI model is analyzing data. Check back later.</p>
        </div>
      )}
    </div>
  )
}