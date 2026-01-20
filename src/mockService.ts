export interface OptimizationRequest {
  originCity: string
  destinationCity: string
  cargoValue: number
  dailyDecayRate: number
  cargoWeight: number
  demandScenarios: Array<{
    demand: number
    probability: number
  }>
}

export interface OptimizationResponse {
  success: boolean
  data: {
    optimalPath: Array<{
      cityName: string
      transportMode: 'road' | 'rail' | 'water'
    }>
    summary: {
      totalCost: number
      totalTime: number
      totalEmission: number
    }
    costBreakdown: {
      transport: number
      timeValue: number
      carbon: number
    }
    distanceBreakdown: {
      road: number
      rail: number
      water: number
    }
  }
}

export async function simulateOptimization(
  _params: OptimizationRequest
): Promise<OptimizationResponse> {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // 返回固定的模拟结果（实际应用中会使用_params进行计算）
  return {
    success: true,
    data: {
      optimalPath: [
        { cityName: '南京市', transportMode: 'rail' },
        { cityName: '徐州市', transportMode: 'rail' },
        { cityName: '连云港市', transportMode: 'water' }
      ],
      summary: {
        totalCost: 28450.25,
        totalTime: 32.5,
        totalEmission: 845.6
      },
      costBreakdown: {
        transport: 15000.0,
        timeValue: 13000.0,
        carbon: 450.25
      },
      distanceBreakdown: {
        road: 0.25,
        rail: 0.6,
        water: 0.15
      }
    }
  }
}

