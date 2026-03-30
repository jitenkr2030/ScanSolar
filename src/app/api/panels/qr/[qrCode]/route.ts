import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { qrCode: string } }
) {
  try {
    const qrCode = params.qrCode

    const panel = await db.panel.findUnique({
      where: { qrCode },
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
          take: 10
        }
      }
    })

    if (!panel) {
      return NextResponse.json(
        { error: 'Panel not found' },
        { status: 404 }
      )
    }

    // Calculate health score
    let healthScore = 100
    const latestSensorData = panel.sensorData[0]
    
    if (latestSensorData) {
      const expectedPower = 350
      const actualPower = latestSensorData.powerOutput
      const powerEfficiency = (actualPower / expectedPower) * 100
      healthScore = Math.min(healthScore, powerEfficiency)
      
      const temp = latestSensorData.temperature
      if (temp < 25 || temp > 45) {
        healthScore -= Math.abs(temp - 35) * 2
      }
      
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
      take: 10
    })

    const response = {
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

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching panel by QR code:', error)
    return NextResponse.json(
      { error: 'Failed to fetch panel details' },
      { status: 500 }
    )
  }
}