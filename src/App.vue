<template>
  <div class="app-container">
    <!-- 页面头部 -->
    <header class="app-header">
      <div class="header-content">
        <h1 class="platform-title">江苏多式联运路径优化平台</h1>
        <div class="status-bar">
          <el-tag type="info" size="small">当前使用模拟数据</el-tag>
        </div>
      </div>
      <!-- 背景图片区域 -->
      <div class="header-background"></div>
    </header>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- 左侧配置面板 -->
      <aside class="config-panel">
        <el-card class="config-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>运输参数配置</span>
            </div>
          </template>
          <el-form
            :model="formData"
            label-width="120px"
            label-position="top"
          >
            <el-form-item label="起点城市">
              <el-select
                v-model="formData.originCity"
                placeholder="请选择起点城市"
                style="width: 100%"
              >
                <el-option
                  v-for="city in cityList"
                  :key="city.value"
                  :label="city.label"
                  :value="city.value"
                />
              </el-select>
            </el-form-item>

            <el-form-item label="终点城市">
              <el-select
                v-model="formData.destinationCity"
                placeholder="请选择终点城市"
                style="width: 100%"
              >
                <el-option
                  v-for="city in cityList"
                  :key="city.value"
                  :label="city.label"
                  :value="city.value"
                />
              </el-select>
            </el-form-item>

            <el-divider />

            <el-form-item label="货物信息">
              <div class="cargo-info">
                <el-form-item label="货物价值（元/吨）">
                  <el-input-number
                    v-model="formData.cargoValue"
                    :min="0"
                    :precision="2"
                    style="width: 100%"
                  />
                </el-form-item>

                <el-form-item label="日衰减率（%）">
                  <el-slider
                    v-model="formData.dailyDecayRate"
                    :min="0.03"
                    :max="0.10"
                    :step="0.001"
                    :format-tooltip="formatDecayRate"
                    show-input
                    :show-input-controls="false"
                    style="width: 100%"
                  />
                </el-form-item>

                <el-form-item label="货物重量（吨）">
                  <el-input-number
                    v-model="formData.cargoWeight"
                    :min="0"
                    :precision="2"
                    style="width: 100%"
                  />
                </el-form-item>
              </div>
            </el-form-item>

            <el-divider />

            <el-form-item label="需求情景配置">
              <div class="demand-scenarios">
                <div
                  v-for="(scenario, index) in formData.demandScenarios"
                  :key="index"
                  class="scenario-row"
                >
                  <el-form-item
                    :label="'情景 ' + (Number(index) + 1)"
                    style="margin-bottom: 0"
                  >
                    <div class="scenario-inputs">
                      <el-input-number
                        v-model="scenario.demand"
                        :min="0"
                        :precision="2"
                        placeholder="需求量(吨)"
                        style="flex: 1; margin-right: 8px"
                      />
                      <el-input-number
                        v-model="scenario.probability"
                        :min="0"
                        :max="1"
                        :precision="3"
                        :step="0.001"
                        placeholder="概率"
                        style="flex: 1; margin-right: 8px"
                      />
                      <el-button
                        v-if="formData.demandScenarios.length > 1"
                        type="danger"
                        :icon="Delete"
                        circle
                        size="small"
                        @click="removeScenario(index)"
                      />
                    </div>
                  </el-form-item>
                </div>
                <el-button
                  v-if="formData.demandScenarios.length < 3"
                  type="primary"
                  :icon="Plus"
                  plain
                  size="small"
                  @click="addScenario"
                  style="width: 100%; margin-top: 8px"
                >
                  添加情景
                </el-button>
                <div class="probability-sum" v-if="formData.demandScenarios.length > 0">
                  <el-text type="info" size="small">
                    概率总和: {{ totalProbability.toFixed(3) }}
                    <el-text
                      :type="totalProbability === 1 ? 'success' : 'danger'"
                      size="small"
                    >
                      {{ totalProbability === 1 ? '✓' : '✗' }}
                    </el-text>
                  </el-text>
                </div>
              </div>
            </el-form-item>

            <el-form-item>
              <el-button
                type="primary"
                :loading="loading"
                :icon="Search"
                @click="handleOptimize"
                style="width: 100%"
              >
                开始优化计算
              </el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </aside>

      <!-- 右侧主视觉区 -->
      <section class="visualization-panel">
        <!-- 路径可视化地图 -->
        <el-card class="map-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>路径可视化地图</span>
            </div>
          </template>
          <div
            id="mapContainer"
            class="map-container"
            :class="{ 'has-data': optimizationResult }"
          >
            <div v-if="!optimizationResult" class="map-placeholder">
              地图可视化区域（待渲染）
            </div>
            <div v-else class="map-content">
              已收到路径数据
              <div class="path-info">
                <el-tag
                  v-for="(node, index) in optimizationResult.data.optimalPath"
                  :key="index"
                  :type="getTransportModeType(node.transportMode)"
                  style="margin: 4px"
                >
                  {{ node.cityName }} ({{ getTransportModeName(node.transportMode) }})
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 优化结果分析 -->
        <el-card class="result-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>优化结果分析</span>
            </div>
          </template>
          <div v-if="!optimizationResult" class="result-placeholder">
            <div class="placeholder-item">总成本</div>
            <div class="placeholder-item">总时间</div>
            <div class="placeholder-item">总碳排放</div>
            <div class="placeholder-item">成本构成饼图</div>
            <div class="placeholder-item">运输方式距离占比环图</div>
          </div>
          <div v-else class="result-content">
            <el-row :gutter="20">
              <!-- KPI指标 -->
              <el-col :span="8">
                <div class="kpi-item">
                  <div class="kpi-label">总成本</div>
                  <div class="kpi-value">
                    ¥{{ optimizationResult.data.summary.totalCost.toLocaleString() }}
                  </div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="kpi-item">
                  <div class="kpi-label">总时间</div>
                  <div class="kpi-value">
                    {{ optimizationResult.data.summary.totalTime }} 小时
                  </div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="kpi-item">
                  <div class="kpi-label">总碳排放</div>
                  <div class="kpi-value">
                    {{ optimizationResult.data.summary.totalEmission }} kg CO₂
                  </div>
                </div>
              </el-col>
            </el-row>

            <el-row :gutter="20" style="margin-top: 20px">
              <!-- 成本构成 -->
              <el-col :span="12">
                <div class="chart-container">
                  <div class="chart-title">成本构成</div>
                  <div class="chart-placeholder" style="min-height: 200px">
                    <div class="cost-breakdown">
                      <div class="breakdown-item">
                        <span>运输成本:</span>
                        <strong>¥{{ optimizationResult.data.costBreakdown.transport.toLocaleString() }}</strong>
                      </div>
                      <div class="breakdown-item">
                        <span>时间价值:</span>
                        <strong>¥{{ optimizationResult.data.costBreakdown.timeValue.toLocaleString() }}</strong>
                      </div>
                      <div class="breakdown-item">
                        <span>碳排放成本:</span>
                        <strong>¥{{ optimizationResult.data.costBreakdown.carbon.toLocaleString() }}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </el-col>

              <!-- 距离占比 -->
              <el-col :span="12">
                <div class="chart-container">
                  <div class="chart-title">运输方式距离占比</div>
                  <div class="chart-placeholder" style="min-height: 200px">
                    <div class="distance-breakdown">
                      <div class="breakdown-item">
                        <span>公路:</span>
                        <strong>{{ (optimizationResult.data.distanceBreakdown.road * 100).toFixed(1) }}%</strong>
                      </div>
                      <div class="breakdown-item">
                        <span>铁路:</span>
                        <strong>{{ (optimizationResult.data.distanceBreakdown.rail * 100).toFixed(1) }}%</strong>
                      </div>
                      <div class="breakdown-item">
                        <span>水路:</span>
                        <strong>{{ (optimizationResult.data.distanceBreakdown.water * 100).toFixed(1) }}%</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </el-card>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Delete, Plus, Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { simulateOptimization, type OptimizationResponse } from './mockService'

// 城市列表
const cityList = [
  { label: '南京市', value: 'nanjing' },
  { label: '无锡市', value: 'wuxi' },
  { label: '徐州市', value: 'xuzhou' },
  { label: '常州市', value: 'changzhou' },
  { label: '苏州市', value: 'suzhou' },
  { label: '南通市', value: 'nantong' },
  { label: '连云港市', value: 'lianyungang' },
  { label: '淮安市', value: 'huaian' },
  { label: '盐城市', value: 'yancheng' },
  { label: '扬州市', value: 'yangzhou' },
  { label: '镇江市', value: 'zhenjiang' },
  { label: '泰州市', value: 'taizhou' },
  { label: '宿迁市', value: 'suqian' }
]

// 表单数据
const formData = ref({
  originCity: '',
  destinationCity: '',
  cargoValue: 150000,
  dailyDecayRate: 0.043,
  cargoWeight: 75,
  demandScenarios: [
    { demand: 0, probability: 0 }
  ]
})


// 加载状态
const loading = ref(false)

// 优化结果
const optimizationResult = ref<OptimizationResponse | null>(null)

// 计算概率总和
const totalProbability = computed(() => {
  return formData.value.demandScenarios.reduce(
    (sum: number, scenario: { demand: number; probability: number }) => sum + scenario.probability,
    0
  )
})

// 格式化衰减率显示
const formatDecayRate = (val: number) => {
  return `${val.toFixed(3)}%`
}

// 添加需求情景
const addScenario = () => {
  if (formData.value.demandScenarios.length < 3) {
    formData.value.demandScenarios.push({ demand: 0, probability: 0 })
  }
}

// 删除需求情景
const removeScenario = (index: number) => {
  if (formData.value.demandScenarios.length > 1) {
    formData.value.demandScenarios.splice(index, 1)
  }
}

// 获取运输方式类型
const getTransportModeType = (mode: string) => {
  const map: Record<string, 'success' | 'warning' | 'info'> = {
    road: 'warning',
    rail: 'success',
    water: 'info'
  }
  return map[mode] || 'info'
}

// 获取运输方式名称
const getTransportModeName = (mode: string) => {
  const map: Record<string, string> = {
    road: '公路',
    rail: '铁路',
    water: '水路'
  }
  return map[mode] || mode
}

// 处理优化计算
const handleOptimize = async () => {
  if (!formData.value.originCity || !formData.value.destinationCity) {
    ElMessage.warning('请选择起点和终点城市')
    return
  }

  if (totalProbability.value !== 1 && formData.value.demandScenarios.length > 1) {
    ElMessage.warning('需求情景的概率总和必须为1')
    return
  }

  loading.value = true
  try {
    const result = await simulateOptimization({
      originCity: formData.value.originCity,
      destinationCity: formData.value.destinationCity,
      cargoValue: formData.value.cargoValue,
      dailyDecayRate: formData.value.dailyDecayRate,
      cargoWeight: formData.value.cargoWeight,
      demandScenarios: formData.value.demandScenarios
    })
    optimizationResult.value = result
    ElMessage.success('优化计算完成')
  } catch (error) {
    ElMessage.error('优化计算失败，请重试')
    console.error(error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* 页面头部 */
.app-header {
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px 40px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.header-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1920&q=80');
  background-size: cover;
  background-position: center;
  opacity: 0.25;
  z-index: 0;
  filter: brightness(0.7);
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.platform-title {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.status-bar {
  display: flex;
  align-items: center;
}

/* 主内容区 */
.main-content {
  display: flex;
  gap: 20px;
  padding: 20px;
  max-width: 1600px;
  margin: 0 auto;
}

/* 左侧配置面板 */
.config-panel {
  flex: 0 0 30%;
  min-width: 0;
}

.config-card {
  height: 100%;
}

.card-header {
  font-size: 16px;
  font-weight: 600;
}

.cargo-info {
  width: 100%;
}

.demand-scenarios {
  width: 100%;
}

.scenario-row {
  margin-bottom: 12px;
}

.scenario-inputs {
  display: flex;
  align-items: center;
}

.probability-sum {
  margin-top: 8px;
  text-align: center;
}

/* 右侧主视觉区 */
.visualization-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.map-card,
.result-card {
  flex: 1;
}

.map-container {
  height: 500px;
  background-color: #fafafa;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.map-placeholder {
  color: #999;
  font-size: 16px;
}

.map-content {
  padding: 20px;
  text-align: center;
}

.path-info {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.map-container.has-data {
  background-color: #f0f9ff;
  border-color: #91caff;
}

/* 结果展示 */
.result-placeholder {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.placeholder-item {
  min-height: 120px;
  background-color: #fafafa;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 14px;
}

.result-content {
  padding: 10px 0;
}

.kpi-item {
  text-align: center;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: white;
}

.kpi-label {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 8px;
}

.kpi-value {
  font-size: 24px;
  font-weight: 600;
}

.chart-container {
  background-color: #fafafa;
  border-radius: 8px;
  padding: 16px;
}

.chart-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #333;
}

.chart-placeholder {
  background-color: white;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  padding: 20px;
}

.cost-breakdown,
.distance-breakdown {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.breakdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.breakdown-item span {
  color: #666;
}

.breakdown-item strong {
  color: #333;
  font-size: 16px;
}
</style>

