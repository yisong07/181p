// 创作者发布节奏表 - 本地存储工具

import { STORAGE_KEYS } from '../data/constants';
import type { Task, TimeBlock, Resource } from '../types';

// 通用存储操作
export const storage = {
  // 获取数据
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading from localStorage [${key}]:`, error);
      return defaultValue;
    }
  },

  // 设置数据
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage [${key}]:`, error);
    }
  },

  // 删除数据
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage [${key}]:`, error);
    }
  },

  // 清空所有应用数据
  clearAll: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },
};

// 任务存储
export const taskStorage = {
  get: (): Task[] => storage.get<Task[]>(STORAGE_KEYS.TASKS, []),
  set: (tasks: Task[]): void => storage.set(STORAGE_KEYS.TASKS, tasks),
  clear: (): void => storage.remove(STORAGE_KEYS.TASKS),
};

// 时间块存储
export const timeBlockStorage = {
  get: (): TimeBlock[] => storage.get<TimeBlock[]>(STORAGE_KEYS.TIME_BLOCKS, []),
  set: (timeBlocks: TimeBlock[]): void => storage.set(STORAGE_KEYS.TIME_BLOCKS, timeBlocks),
  clear: (): void => storage.remove(STORAGE_KEYS.TIME_BLOCKS),
};

// 资源存储
export const resourceStorage = {
  get: (): Resource[] => storage.get<Resource[]>(STORAGE_KEYS.RESOURCES, []),
  set: (resources: Resource[]): void => storage.set(STORAGE_KEYS.RESOURCES, resources),
  clear: (): void => storage.remove(STORAGE_KEYS.RESOURCES),
};

// 设置存储
export const settingsStorage = {
  get: <T>(key: string, defaultValue: T): T => {
    const settings = storage.get<Record<string, unknown>>(STORAGE_KEYS.SETTINGS, {});
    return (settings[key] as T) ?? defaultValue;
  },
  set: <T>(key: string, value: T): void => {
    const settings = storage.get<Record<string, unknown>>(STORAGE_KEYS.SETTINGS, {});
    settings[key] = value;
    storage.set(STORAGE_KEYS.SETTINGS, settings);
  },
  clear: (): void => storage.remove(STORAGE_KEYS.SETTINGS),
};
