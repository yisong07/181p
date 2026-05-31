// 创作者发布节奏表 - 示例数据

import type { Task, TimeBlock, Resource, Conflict } from '../types';
import { DEFAULT_TIME_BLOCKS } from './constants';

// 生成唯一ID
const generateId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// 获取未来/过去的日期
const getRelativeDate = (daysOffset: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

// 示例时间块
export const getSampleTimeBlocks = (): TimeBlock[] => [
  ...DEFAULT_TIME_BLOCKS.map(tb => ({
    ...tb,
    id: generateId('tb'),
  })),
  {
    id: generateId('tb'),
    title: '深夜写作',
    startTime: '22:00',
    endTime: '24:00',
    color: '#8b5cf6',
    description: '安静创作时间',
  },
];

// 示例任务
export const getSampleTasks = (): Task[] => [
  {
    id: generateId('task'),
    title: 'React 性能优化指南',
    contentType: 'article',
    status: 'published',
    priority: 'high',
    scheduledDate: getRelativeDate(-2),
    description: '深入讲解 React 应用性能优化的各种技巧',
    tags: ['教程', '原创', '深度'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: 'AI 工具测评视频',
    contentType: 'video',
    status: 'scheduled',
    priority: 'high',
    scheduledDate: getRelativeDate(1),
    description: '对比测试主流 AI 编程助手',
    tags: ['评测', '原创'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: '独立开发者播客第3期',
    contentType: 'podcast',
    status: 'draft',
    priority: 'medium',
    scheduledDate: getRelativeDate(3),
    description: '采访一位成功的独立开发者',
    tags: ['系列', '合作'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: '每日技术快讯',
    contentType: 'social',
    status: 'scheduled',
    priority: 'low',
    scheduledDate: getRelativeDate(0),
    description: '分享今日技术圈热点',
    tags: ['快讯'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: 'TypeScript 高级类型教程',
    contentType: 'article',
    status: 'draft',
    priority: 'medium',
    scheduledDate: getRelativeDate(5),
    description: '详解 TS 条件类型、映射类型等高级特性',
    tags: ['教程', '原创', '深度'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: '开发工具链分享',
    contentType: 'video',
    status: 'scheduled',
    priority: 'medium',
    scheduledDate: getRelativeDate(2),
    description: '展示我的高效开发环境配置',
    tags: ['教程', '原创'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: '周末阅读清单',
    contentType: 'social',
    status: 'draft',
    priority: 'low',
    scheduledDate: getRelativeDate(4),
    description: '推荐本周值得一读的技术文章',
    tags: ['快讯', '转载'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: '前端架构设计思路',
    contentType: 'article',
    status: 'published',
    priority: 'high',
    scheduledDate: getRelativeDate(-5),
    description: '分享大型前端项目的架构经验',
    tags: ['观点', '原创', '深度'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: '代码审查最佳实践',
    contentType: 'podcast',
    status: 'scheduled',
    priority: 'medium',
    scheduledDate: getRelativeDate(7),
    description: '讨论如何做好代码审查',
    tags: ['教程', '合作'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: generateId('task'),
    title: '新框架尝鲜体验',
    contentType: 'video',
    status: 'draft',
    priority: 'low',
    scheduledDate: getRelativeDate(6),
    description: '试用最近流行的前端框架',
    tags: ['评测', '原创'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// 示例资源
export const getSampleResources = (): Resource[] => [
  {
    id: generateId('res'),
    name: '微信公众号',
    type: 'platform',
    description: '主要发布长文章',
  },
  {
    id: generateId('res'),
    name: 'Bilibili',
    type: 'platform',
    description: '视频内容主平台',
  },
  {
    id: generateId('res'),
    name: '小宇宙',
    type: 'platform',
    description: '播客发布平台',
  },
  {
    id: generateId('res'),
    name: 'Twitter/X',
    type: 'platform',
    description: '短内容和技术分享',
  },
  {
    id: generateId('res'),
    name: 'Notion',
    type: 'tool',
    description: '内容策划和草稿',
  },
  {
    id: generateId('res'),
    name: 'Obsidian',
    type: 'tool',
    description: '知识管理和写作',
  },
  {
    id: generateId('res'),
    name: '文章模板',
    type: 'template',
    description: '标准文章结构模板',
  },
  {
    id: generateId('res'),
    name: '视频脚本模板',
    type: 'template',
    description: '视频内容规划模板',
  },
];

// 示例冲突
export const getSampleConflicts = (): Conflict[] => [
  {
    id: generateId('conflict'),
    type: 'deadline_risk',
    taskId1: '',
    message: '高优先级任务即将到期，请尽快完成',
    severity: 'warning',
    createdAt: new Date().toISOString(),
  },
];
