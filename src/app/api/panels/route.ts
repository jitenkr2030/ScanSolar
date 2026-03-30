import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const siteId = searchParams.get('siteId')
    const status = searchParams.get('status')

    let whereClause: any = {}
    
    if (siteId && siteId !== 'all') {
      whereClause.siteId = siteId
    }
    
    if (status) {
      whereClause.status = status
    }

    const panels = await db.panel.findMany({
      where: whereClause,
      include: {
        site: {
          include: {
            client: true
          }
        },
        sensorData: {
          orderBy: {
            timestamp: 'desc'
          },
          take: 1
        },
        maintenance: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 3
        }
      }
    })

    // Calculate health scores and get alerts for each panel
    const panelsWithScores = await Promise.all(
      panels.map(async (panel) => {
        // Get latest sensor data
        const latestSensorData = panel.sensorData[0]
        
        // Calculate health score based on various factors
        let healthScore = 100
        
        if (latestSensorData) {
          // Factor in power output efficiency
          const expectedPower = 350 // Expected power output in watts
          const actualPower = latestSensorData.powerOutput
          const powerEfficiency = (actualPower / expectedPower) * 100
          healthScore = Math.min(healthScore, powerEfficiency)
          
          // Factor in temperature (optimal range: 25-45°C)
          const temp = latestSensorData.temperature
          if (temp < 25 || temp > 45) {
            healthScore -= Math.abs(temp - 35) * 2
          }
          
          // Factor in voltage stability
          const voltage = latestSensorData.voltage
          if (voltage < 30 || voltage > 40) {
            healthScore -= 10
          }
        }
        
        // Get alerts for this panel
        const alerts = await db.alert.findMany({
          where: {
            panelId: panel.id,
            isRead: false
          },
          orderBy: {
            createdAt: 'desc'
          },
          take: 5
        })

        return {
          ...panel,
          healthScore: Math.max(0, Math.round(healthScore)),
          latestSensorData: latestSensorData || null,
          alerts: alerts.map(alert => ({
            type: alert.type,
            severity: alert.severity,
            title: alert.title,
            message: alert.message
          }))
        }
      })
    )

    return NextResponse.json(panelsWithScores)
  } catch (error) {
    console.error('Error fetching panels:', error)
    return NextResponse.json(
      { error: 'Failed to fetch panels' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { qrCode, serialNumber, model, siteId, locationX, locationY } = body

    const panel = await db.panel.create({
      data: {
        qrCode,
        serialNumber,
        model,
        siteId,
        locationX,
        locationY,
        installDate: new Date(),
        status: 'ACTIVE'
      },
      include: {
        site: true
      }
    })

    return NextResponse.json(panel)
  } catch (error) {
    console.error('Error creating panel:', error)
    return NextResponse.json(
      { error: 'Failed to create panel' },
      { status: 500 }
    )
  }
}