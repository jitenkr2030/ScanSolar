'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts'
import { 
  Zap, 
  Battery, 
  Thermometer, 
  Sun, 
  TrendingUp, 
  TrendingDown,
  Activity,
  RefreshCw
} from 'lucide-react'

interface SensorDataPoint {
  timestamp: string
  voltage: number
  current: number
  powerOutput: number
  temperature: number
  sunlightIntensity: number
}

interface RealTimeSensorProps {
  panelId: string
  panelName: string
}

// Generate mock historical data
const generateMockData = (): SensorDataPoint[] => {
  const data: SensorDataPoint[] = []
  const now = new Date()
  
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000)
    const hour = timestamp.getHours()
    const isDaylight = hour >= 6 && hour <= 18
    
    // Simulate daily solar production pattern
    const sunIntensity = isDaylight 
      ? Math.sin((hour - 6) * Math.PI / 12) * 1000 + Math.random() * 100
      : Math.random() * 50
    
    data.push({
      timestamp: timestamp.toISOString(),
      voltage: isDaylight ? 35 + Math.random() * 5 : 0,
      current: isDaylight ? 8 + Math.random() * 2 : 0,
      powerOutput: isDaylight ? sunIntensity * 0.35 + Math.random() * 50 : Math.random() * 10,
      temperature: 25 + Math.random() * 20 + (isDaylight ? 10 : 0),
      sunlightIntensity: sunIntensity
    })
  }
  
  return data
}

export default function RealTimeSensor({ panelId, panelName }: RealTimeSensorProps) {
  const [sensorData, setSensorData] = useState<SensorDataPoint[]>(() => generateMockData())
  const [loading, setLoading] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const [isLive, setIsLive] = useState(true)

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return

    const interval = setInterval(() => {
      setSensorData(prevData => {
        const newData = [...prevData]
        const now = new Date()
        const hour = now.getHours()
        const isDaylight = hour >= 6 && hour <= 18
        
        // Remove oldest data point and add new one
        if (newData.length > 24) {
          newData.shift()
        }
        
        const sunIntensity = isDaylight 
          ? Math.sin((hour - 6) * Math.PI / 12) * 1000 + Math.random() * 100
          : Math.random() * 50
        
        newData.push({
          timestamp: now.toISOString(),
          voltage: isDaylight ? 35 + Math.random() * 5 : 0,
          current: isDaylight ? 8 + Math.random() * 2 : 0,
          powerOutput: isDaylight ? sunIntensity * 0.35 + Math.random() * 50 : Math.random() * 10,
          temperature: 25 + Math.random() * 20 + (isDaylight ? 10 : 0),
          sunlightIntensity: sunIntensity
        })
        
        return newData
      })
      
      setLastUpdate(new Date())
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [isLive])

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const latestData = sensorData[sensorData.length - 1]
  const previousData = sensorData[sensorData.length - 2]
  
  const getTrend = (current: number, previous: number) => {
    if (!previous) return null
    return current > previous ? 'up' : current < previous ? 'down' : 'stable'
  }

  const getTrendIcon = (trend: string | null) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3 w-3 text-green-600" />
      case 'down': return <TrendingDown className="h-3 w-3 text-red-600" />
      default: return <Activity className="h-3 w-3 text-gray-600" />
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded"></div>
            ))}
          </div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{panelName}</h3>
          <p className="text-sm text-muted-foreground">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={isLive ? "default" : "secondary"}>
            {isLive ? "Live" : "Paused"}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsLive(!isLive)}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLive ? 'animate-spin' : ''}`} />
            {isLive ? 'Pause' : 'Resume'}
          </Button>
        </div>
      </div>

      {/* Current Metrics */}
      {latestData && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Power Output</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold">
                  {latestData.powerOutput.toFixed(1)} W
                </div>
                {getTrendIcon(getTrend(latestData.powerOutput, previousData?.powerOutput || 0))}
              </div>
              <p className="text-xs text-muted-foreground">
                Real-time generation
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Voltage</CardTitle>
              <Battery className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold">
                  {latestData.voltage.toFixed(1)} V
                </div>
                {getTrendIcon(getTrend(latestData.voltage, previousData?.voltage || 0))}
              </div>
              <p className="text-xs text-muted-foreground">
                Current voltage level
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Temperature</CardTitle>
              <Thermometer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold">
                  {latestData.temperature.toFixed(1)}°C
                </div>
                {getTrendIcon(getTrend(latestData.temperature, previousData?.temperature || 0))}
              </div>
              <p className="text-xs text-muted-foreground">
                Panel temperature
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sunlight Intensity</CardTitle>
              <Sun className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold">
                  {latestData.sunlightIntensity.toFixed(0)} W/m²
                </div>
                {getTrendIcon(getTrend(latestData.sunlightIntensity, previousData?.sunlightIntensity || 0))}
              </div>
              <p className="text-xs text-muted-foreground">
                Solar irradiance
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Charts */}
      <Tabs defaultValue="power" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="power">Power Output</TabsTrigger>
          <TabsTrigger value="voltage">Voltage & Current</TabsTrigger>
          <TabsTrigger value="temperature">Temperature</TabsTrigger>
          <TabsTrigger value="efficiency">Efficiency</TabsTrigger>
        </TabsList>

        <TabsContent value="power" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Power Output Over Time</CardTitle>
              <CardDescription>
                Real-time power generation in watts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={sensorData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="timestamp" 
                    tickFormatter={formatTime}
                  />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleString()}
                    formatter={(value: any) => [`${value.toFixed(1)} W`, 'Power Output']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="powerOutput" 
                    stroke="#f59e0b" 
                    fill="#fbbf24" 
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voltage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Voltage & Current</CardTitle>
              <CardDescription>
                Electrical parameters over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sensorData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="timestamp" 
                    tickFormatter={formatTime}
                  />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleString()}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="voltage" 
                    stroke="#3b82f6" 
                    name="Voltage (V)"
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="current" 
                    stroke="#10b981" 
                    name="Current (A)"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="temperature" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Panel Temperature</CardTitle>
              <CardDescription>
                Temperature variations over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={sensorData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="timestamp" 
                    tickFormatter={formatTime}
                  />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleString()}
                    formatter={(value: any) => [`${value.toFixed(1)}°C`, 'Temperature']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#ef4444" 
                    fill="#f87171" 
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="efficiency" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Efficiency</CardTitle>
              <CardDescription>
                Power output relative to sunlight intensity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sensorData.map(d => ({
                  ...d,
                  efficiency: d.sunlightIntensity > 0 ? (d.powerOutput / d.sunlightIntensity) * 100 : 0
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="timestamp" 
                    tickFormatter={formatTime}
                  />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleString()}
                    formatter={(value: any) => [`${value.toFixed(1)}%`, 'Efficiency']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="efficiency" 
                    stroke="#8b5cf6" 
                    name="Efficiency (%)"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}