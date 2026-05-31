// 创作者发布节奏表 - 通用工具函数

import { format, parseISO, isSameDay, isSameWeek, isSameMonth, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import type { Task, TimeBlock, Conflict, ContentType } from '../types';
import { CONTENT_TYPES } from '../data/constants';

// 生成唯一ID
export const generateId = (prefix: string = 'id'): string => 
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// 格式化日期
export const formatDate = (date: string | Date, formatStr: string = 'yyyy-MM-dd'): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, formatStr, { locale: zhCN });
};

// 获取内容类型配置
export const getContentTypeConfig = (type: ContentType) => 
  CONTENT_TYPES.find(ct => ct.type === type) || CONTENT_TYPES[0];

// 获取内容类型颜色
export const getContentTypeColor = (type: ContentType): string => 
  getContentTypeConfig(type).color;

// 获取内容类型标签
export const getContentTypeLabel = (type: ContentType): string => 
  getContentTypeConfig(type).label;

// 按日期分组任务
export const groupTasksByDate = (tasks: Task[]): Record<string, Task[]> => {
  return tasks.reduce((acc, task) => {
    const date = task.scheduledDate;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(task);
    return acc;
  }, {} as Record<string, Task[]>);
};

// 按内容类型分组任务
export const groupTasksByType = (tasks: Task[]): Record<ContentType, Task[]> => {
  return tasks.reduce((acc, task) => {
    if (!acc[task.contentType]) {
      acc[task.contentType] = [];
    }
    acc[task.contentType].push(task);
    return acc;
  }, {} as Record<ContentType, Task[]>);
};

// 按状态分组任务
export const groupTasksByStatus = (tasks: Task[]) => {
  return tasks.reduce((acc, task) => {
    if (!acc[task.status]) {
      acc[task.status] = [];
    }
    acc[task.status].push(task);
    return acc;
  }, {} as Record<string, Task[]>);
};

// 获取指定日期范围内的任务
export const getTasksInRange = (tasks: Task[], startDate: string, endDate: string): Task[] => {
  return tasks.filter(task => {
    const taskDate = task.scheduledDate;
    return taskDate >= startDate && taskDate <= endDate;
  });
};

// 获取今日任务
export const getTodayTasks = (tasks: Task[]): Task[] => {
  const today = new Date().toISOString().split('T')[0];
  return tasks.filter(task => task.scheduledDate === today);
};

// 获取本周任务
export const getWeekTasks = (tasks: Task[]): Task[] => {
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
  
  return tasks.filter(task => {
    const taskDate = parseISO(task.scheduledDate);
    return taskDate >= weekStart && taskDate <= weekEnd;
  });
};

// 获取即将到来的任务（未来7天）
export const getUpcomingTasks = (tasks: Task[], days: number = 7): Task[] => {
  const today = new Date();
  const futureDate = new Date();
  futureDate.setDate(today.getDate() + days);
  
  const todayStr = today.toISOString().split('T')[0];
  const futureStr = futureDate.toISOString().split('T')[0];
  
  return tasks
    .filter(task => task.scheduledDate >= todayStr && task.scheduledDate <= futureStr)
    .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));
};

// 检测时间冲突
export const detectTimeConflicts = (tasks: Task[], timeBlocks: TimeBlock[]): Conflict[] => {
  const conflicts: Conflict[] = [];
  
  // 检测同一天多个高优先级任务
  const tasksByDate = groupTasksByDate(tasks);
  Object.entries(tasksByDate).forEach(([date, dayTasks]) => {
    const highPriorityTasks = dayTasks.filter(t => t.priority === 'high');
    if (highPriorityTasks.length > 2) {
      conflicts.push({
        id: generateId('conflict'),
        type: 'deadline_risk',
        taskId1: highPriorityTasks[0].id,
        message: `${date} 安排了 ${highPriorityTasks.length} 个高优先级任务，建议分散安排`,
        severity: 'warning',
        createdAt: new Date().toISOString(),
      });
    }
  });
  
  // 检测已过期但未完成的任务
  const today = new Date().toISOString().split('T')[0];
  tasks.forEach(task => {
    if (task.scheduledDate < today && task.status !== 'published' && task.status !== 'cancelled') {
      conflicts.push({
        id: generateId('conflict'),
        type: 'deadline_risk',
        taskId1: task.id,
        message: `「${task.title}」已过期但尚未完成`,
        severity: 'error',
        createdAt: new Date().toISOString(),
      });
    }
  });
  
  return conflicts;
};

// 计算完成率
export const calculateCompletionRate = (tasks: Task[]): number => {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter(t => t.status === 'published').length;
  return Math.round((completed / tasks.length) * 100);
};

// 导出数据到JSON文件
export const exportToJson = (data: unknown, filename: string): void => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// 从JSON文件导入数据
export const importFromJson = <T>(file: File): Promise<T> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        resolve(data);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

// 截断文本
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// 获取月份天数
export const getDaysInMonth = (year: number, month: number): Date[] => {
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0);
  return eachDayOfInterval({ start, end });
};

// 获取周天数
export const getDaysInWeek = (date: Date): Date[] => {
  const start = startOfWeek(date, { weekStartsOn: 1 });
  const end = endOfWeek(date, { weekStartsOn: 1 });
  return eachDayOfInterval({ start, end });
};
