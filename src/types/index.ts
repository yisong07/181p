// 创作者发布节奏表 - 类型定义

// 内容类型
export type ContentType = 'article' | 'video' | 'podcast' | 'social';

// 发布状态
export type PublishStatus = 'draft' | 'scheduled' | 'published' | 'cancelled';

// 优先级
export type Priority = 'low' | 'medium' | 'high';

// 时间块
export interface TimeBlock {
  id: string;
  title: string;
  startTime: string; // ISO 8601 format
  endTime: string;   // ISO 8601 format
  color: string;
  description?: string;
}

// 任务
export interface Task {
  id: string;
  title: string;
  contentType: ContentType;
  status: PublishStatus;
  priority: Priority;
  scheduledDate: string; // ISO 8601 format (date only)
  timeBlockId?: string;
  description?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// 资源
export interface Resource {
  id: string;
  name: string;
  type: 'platform' | 'tool' | 'template';
  url?: string;
  description?: string;
}

// 冲突
export interface Conflict {
  id: string;
  type: 'time_overlap' | 'resource_conflict' | 'deadline_risk';
  taskId1: string;
  taskId2?: string;
  message: string;
  severity: 'warning' | 'error';
  createdAt: string;
}

// 内容类型配置
export interface ContentTypeConfig {
  type: ContentType;
  label: string;
  icon: string;
  color: string;
  avgProductionHours: number;
}

// 统计数据
export interface Statistics {
  totalTasks: number;
  tasksByType: Record<ContentType, number>;
  tasksByStatus: Record<PublishStatus, number>;
  tasksByMonth: Record<string, number>;
  completionRate: number;
  upcomingTasks: Task[];
  conflictCount: number;
}

// 应用状态
export interface AppState {
  tasks: Task[];
  timeBlocks: TimeBlock[];
  conflicts: Conflict[];
  resources: Resource[];
  selectedDate: string;
  viewMode: 'day' | 'week' | 'month';
}

// 导出/导入数据格式
export interface ExportData {
  version: string;
  exportDate: string;
  tasks: Task[];
  timeBlocks: TimeBlock[];
  resources: Resource[];
}
