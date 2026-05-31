// 创作者发布节奏表 - 常量定义

import type { ContentTypeConfig, ContentType, Priority, PublishStatus } from '../types';

// 内容类型配置
export const CONTENT_TYPES: ContentTypeConfig[] = [
  {
    type: 'article',
    label: '文章',
    icon: 'FileText',
    color: '#3b82f6', // blue-500
    avgProductionHours: 4,
  },
  {
    type: 'video',
    label: '视频',
    icon: 'Video',
    color: '#ef4444', // red-500
    avgProductionHours: 8,
  },
  {
    type: 'podcast',
    label: '播客',
    icon: 'Mic',
    color: '#8b5cf6', // violet-500
    avgProductionHours: 3,
  },
  {
    type: 'social',
    label: '社媒',
    icon: 'Share2',
    color: '#10b981', // emerald-500
    avgProductionHours: 1,
  },
];

// 优先级配置
export const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: '低', color: '#6b7280' },    // gray-500
  { value: 'medium', label: '中', color: '#f59e0b' }, // amber-500
  { value: 'high', label: '高', color: '#dc2626' },   // red-600
];

// 状态配置
export const STATUSES: { value: PublishStatus; label: string; color: string }[] = [
  { value: 'draft', label: '草稿', color: '#6b7280' },      // gray-500
  { value: 'scheduled', label: '已排期', color: '#3b82f6' }, // blue-500
  { value: 'published', label: '已发布', color: '#10b981' }, // emerald-500
  { value: 'cancelled', label: '已取消', color: '#ef4444' }, // red-500
];

// 时间块颜色选项
export const TIME_BLOCK_COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#84cc16', // lime
];

// 预设标签
export const PRESET_TAGS = [
  '教程',
  '评测',
  '观点',
  '新闻',
  '深度',
  '快讯',
  '系列',
  '合作',
  '原创',
  '转载',
];

// 本地存储键名
export const STORAGE_KEYS = {
  TASKS: 'creator_rhythm_tasks',
  TIME_BLOCKS: 'creator_rhythm_time_blocks',
  RESOURCES: 'creator_rhythm_resources',
  SETTINGS: 'creator_rhythm_settings',
};

// 应用版本
export const APP_VERSION = '1.0.0';

// 默认时间块
export const DEFAULT_TIME_BLOCKS = [
  {
    id: 'tb-morning',
    title: '上午创作',
    startTime: '09:00',
    endTime: '12:00',
    color: '#3b82f6',
    description: '专注创作时间',
  },
  {
    id: 'tb-afternoon',
    title: '下午创作',
    startTime: '14:00',
    endTime: '17:00',
    color: '#10b981',
    description: '内容制作时间',
  },
  {
    id: 'tb-evening',
    title: '晚间发布',
    startTime: '19:00',
    endTime: '21:00',
    color: '#f59e0b',
    description: '内容发布与互动',
  },
];
