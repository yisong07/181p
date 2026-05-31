# 创作者发布节奏表

一个专为内容创作者设计的时间/日程创意工具，帮助你安排文章、视频、播客和社媒发布，并展示频率统计。

## 功能特性

### 核心模块
- **日历视图** - 月历展示所有任务，支持点击日期查看和编辑
- **时间块管理** - 规划创作时间段，合理分配精力
- **任务管理** - 创建、编辑、删除任务，支持筛选和搜索
- **冲突检测** - 自动检测时间冲突和过期任务
- **统计可视化** - 图表展示内容分布、完成率、趋势分析

### 数据管理
- **本地存储** - 数据自动保存到浏览器 localStorage
- **导入/导出** - 支持 JSON 格式数据备份和恢复
- **示例数据** - 一键加载示例数据体验功能

### 内容类型支持
- 文章 (Article)
- 视频 (Video)
- 播客 (Podcast)
- 社媒 (Social)

## 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite 8
- **样式方案**: Tailwind CSS 3
- **图表库**: Recharts
- **日期处理**: date-fns
- **图标库**: Lucide React

## 项目结构

```
creator-rhythm/
├── src/
│   ├── components/          # 组件目录
│   │   ├── Calendar/        # 日历组件
│   │   ├── Task/            # 任务组件
│   │   ├── TimeBlock/       # 时间块组件
│   │   ├── Stats/           # 统计组件
│   │   └── Layout/          # 布局组件
│   ├── context/             # React Context
│   │   └── AppContext.tsx   # 全局状态管理
│   ├── data/                # 数据和常量
│   │   ├── constants.ts     # 常量定义
│   │   └── sampleData.ts    # 示例数据
│   ├── types/               # TypeScript 类型
│   │   └── index.ts         # 类型定义
│   ├── utils/               # 工具函数
│   │   ├── helpers.ts       # 通用工具
│   │   └── storage.ts       # 本地存储
│   ├── App.tsx              # 主组件
│   ├── App.css              # 全局样式
│   ├── index.css            # 入口样式
│   └── main.tsx             # 应用入口
├── public/                  # 静态资源
├── index.html               # HTML 模板
├── package.json             # 依赖配置
├── tailwind.config.js       # Tailwind 配置
├── postcss.config.js        # PostCSS 配置
└── tsconfig.json            # TypeScript 配置
```

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

应用将在 http://localhost:5173 启动（如果端口被占用会自动尝试其他端口）

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 使用指南

### 1. 首次使用
- 点击右上角「加载示例」按钮加载示例数据
- 或直接在日历中点击日期创建新任务

### 2. 创建任务
- 在日历视图中点击任意日期
- 或在任务管理中点击「新建任务」
- 填写任务信息：标题、类型、状态、优先级、日期等

### 3. 管理时间块
- 切换到「时间块」标签
- 添加你的固定创作时间段
- 帮助合理规划每日工作

### 4. 查看统计
- 在「概览」页面查看关键指标
- 在「统计」页面查看详细数据分析
- 了解你的内容发布节奏

### 5. 数据备份
- 点击「导出」按钮下载 JSON 备份文件
- 需要恢复时点击「导入」选择备份文件

## Docker 部署

### 构建镜像
```bash
docker build -t creator-rhythm .
```

### 运行容器
```bash
docker run -d -p 80:80 --name creator-rhythm creator-rhythm
```

访问 http://localhost 即可使用

## 主要数据对象

### 任务 (Task)
```typescript
{
  id: string;
  title: string;
  contentType: 'article' | 'video' | 'podcast' | 'social';
  status: 'draft' | 'scheduled' | 'published' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  scheduledDate: string;
  description?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}
```

### 时间块 (TimeBlock)
```typescript
{
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  color: string;
  description?: string;
}
```

### 冲突 (Conflict)
```typescript
{
  id: string;
  type: 'time_overlap' | 'resource_conflict' | 'deadline_risk';
  taskId1: string;
  taskId2?: string;
  message: string;
  severity: 'warning' | 'error';
  createdAt: string;
}
```

## 后续扩展建议

### 功能扩展
1. **重复任务** - 支持设置周期性重复任务
2. **拖拽排序** - 日历支持拖拽调整任务日期
3. **标签管理** - 自定义标签颜色和分类
4. **模板功能** - 保存常用任务为模板
5. **导出日历** - 支持导出为 iCal 格式
6. **截图分享** - 生成精美的发布计划图片

### 技术优化
1. **数据同步** - 添加云端同步功能
2. **PWA 支持** - 支持离线使用和桌面安装
3. **主题切换** - 支持深色模式
4. **多语言** - 国际化支持
5. **键盘快捷键** - 提升操作效率

### 集成扩展
1. **平台 API** - 对接内容平台自动同步发布状态
2. **通知提醒** - 任务到期邮件/推送提醒
3. **协作功能** - 团队共享和协作编辑

## 开源协议

MIT License

## 致谢

本项目参考了 Sanskriti 项目的工程组织方式，但实现了完全不同的产品功能和视觉设计。
