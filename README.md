# 江苏多式联运路径优化平台

一个基于 Vue 3 的现代化单页应用，用于帮助物流企业为高价值、时间敏感型货物规划成本最低的运输路径。

## 技术栈

- **框架**: Vue 3 (Composition API + `<script setup>`)
- **构建工具**: Vite
- **UI组件库**: Element Plus (按需自动导入)
- **可视化库**: ECharts 5
- **HTTP客户端**: Axios
- **语言**: TypeScript
- **包管理器**: pnpm (推荐) 或 npm

## 功能特性

- 🗺️ 运输路径可视化
- 📊 多维度成本分析（运输成本、时间价值、碳排放）
- 🚚 多式联运路径优化（公路/铁路/水路）
- ⚙️ 灵活的运输参数配置
- 📈 实时优化结果展示

## 安装依赖

使用 pnpm (推荐):
```bash
pnpm install
```

或使用 npm:
```bash
npm install
```

## 运行项目

开发模式:
```bash
pnpm dev
# 或
npm run dev
```

项目将在 `http://localhost:3000` 启动。

## 构建项目

生产构建:
```bash
pnpm build
# 或
npm run build
```

预览构建结果:
```bash
pnpm preview
# 或
npm run preview
```

## 项目结构

```
├── src/
│   ├── App.vue           # 主应用组件
│   ├── main.ts           # 应用入口
│   ├── mockService.ts    # 模拟优化服务
│   └── vite-env.d.ts     # TypeScript 类型声明
├── index.html            # HTML 模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
└── README.md             # 项目说明
```

## 使用说明

1. 在左侧配置面板中设置运输参数：
   - 选择起点和终点城市
   - 配置货物信息（价值、衰减率、重量）
   - 设置需求情景（最多3组）
   
2. 点击"开始优化计算"按钮

3. 查看右侧的优化结果：
   - 路径可视化地图
   - 总成本、总时间、总碳排放
   - 成本构成分析
   - 运输方式距离占比

## 注意事项

- 当前版本使用模拟数据进行演示
- 需求情景的概率总和必须为 1
- 日衰减率范围：0.03% - 0.10%

## 开发计划

- [ ] 集成真实的地图可视化（ECharts 地图）
- [ ] 实现真实的优化算法接口
- [ ] 添加成本构成和距离占比的图表可视化
- [ ] 支持路径详情查看和导出




一个基于 Vue 3 的现代化单页应用，用于帮助物流企业为高价值、时间敏感型货物规划成本最低的运输路径。

## 技术栈

- **框架**: Vue 3 (Composition API + `<script setup>`)
- **构建工具**: Vite
- **UI组件库**: Element Plus (按需自动导入)
- **可视化库**: ECharts 5
- **HTTP客户端**: Axios
- **语言**: TypeScript
- **包管理器**: pnpm (推荐) 或 npm

## 功能特性

- 🗺️ 运输路径可视化
- 📊 多维度成本分析（运输成本、时间价值、碳排放）
- 🚚 多式联运路径优化（公路/铁路/水路）
- ⚙️ 灵活的运输参数配置
- 📈 实时优化结果展示

## 安装依赖

使用 pnpm (推荐):
```bash
pnpm install
```

或使用 npm:
```bash
npm install
```

## 运行项目

开发模式:
```bash
pnpm dev
# 或
npm run dev
```

项目将在 `http://localhost:3000` 启动。

## 构建项目

生产构建:
```bash
pnpm build
# 或
npm run build
```

预览构建结果:
```bash
pnpm preview
# 或
npm run preview
```

## 项目结构

```
├── src/
│   ├── App.vue           # 主应用组件
│   ├── main.ts           # 应用入口
│   ├── mockService.ts    # 模拟优化服务
│   └── vite-env.d.ts     # TypeScript 类型声明
├── index.html            # HTML 模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
└── README.md             # 项目说明
```

## 使用说明

1. 在左侧配置面板中设置运输参数：
   - 选择起点和终点城市
   - 配置货物信息（价值、衰减率、重量）
   - 设置需求情景（最多3组）
   
2. 点击"开始优化计算"按钮

3. 查看右侧的优化结果：
   - 路径可视化地图
   - 总成本、总时间、总碳排放
   - 成本构成分析
   - 运输方式距离占比

## 注意事项

- 当前版本使用模拟数据进行演示
- 需求情景的概率总和必须为 1
- 日衰减率范围：0.03% - 0.10%

## 开发计划

- [ ] 集成真实的地图可视化（ECharts 地图）
- [ ] 实现真实的优化算法接口
- [ ] 添加成本构成和距离占比的图表可视化
- [ ] 支持路径详情查看和导出




一个基于 Vue 3 的现代化单页应用，用于帮助物流企业为高价值、时间敏感型货物规划成本最低的运输路径。

## 技术栈

- **框架**: Vue 3 (Composition API + `<script setup>`)
- **构建工具**: Vite
- **UI组件库**: Element Plus (按需自动导入)
- **可视化库**: ECharts 5
- **HTTP客户端**: Axios
- **语言**: TypeScript
- **包管理器**: pnpm (推荐) 或 npm

## 功能特性

- 🗺️ 运输路径可视化
- 📊 多维度成本分析（运输成本、时间价值、碳排放）
- 🚚 多式联运路径优化（公路/铁路/水路）
- ⚙️ 灵活的运输参数配置
- 📈 实时优化结果展示

## 安装依赖

使用 pnpm (推荐):
```bash
pnpm install
```

或使用 npm:
```bash
npm install
```

## 运行项目

开发模式:
```bash
pnpm dev
# 或
npm run dev
```

项目将在 `http://localhost:3000` 启动。

## 构建项目

生产构建:
```bash
pnpm build
# 或
npm run build
```

预览构建结果:
```bash
pnpm preview
# 或
npm run preview
```

## 项目结构

```
├── src/
│   ├── App.vue           # 主应用组件
│   ├── main.ts           # 应用入口
│   ├── mockService.ts    # 模拟优化服务
│   └── vite-env.d.ts     # TypeScript 类型声明
├── index.html            # HTML 模板
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
└── README.md             # 项目说明
```

## 使用说明

1. 在左侧配置面板中设置运输参数：
   - 选择起点和终点城市
   - 配置货物信息（价值、衰减率、重量）
   - 设置需求情景（最多3组）
   
2. 点击"开始优化计算"按钮

3. 查看右侧的优化结果：
   - 路径可视化地图
   - 总成本、总时间、总碳排放
   - 成本构成分析
   - 运输方式距离占比

## 注意事项

- 当前版本使用模拟数据进行演示
- 需求情景的概率总和必须为 1
- 日衰减率范围：0.03% - 0.10%

## 开发计划

- [ ] 集成真实的地图可视化（ECharts 地图）
- [ ] 实现真实的优化算法接口
- [ ] 添加成本构成和距离占比的图表可视化
- [ ] 支持路径详情查看和导出





