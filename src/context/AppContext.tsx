// 创作者发布节奏表 - 全局状态管理

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { Task, TimeBlock, Resource, Conflict, AppState, ContentType, Priority, PublishStatus } from '../types';
import { taskStorage, timeBlockStorage, resourceStorage } from '../utils/storage';
import { detectTimeConflicts, generateId } from '../utils/helpers';
import { getSampleTasks, getSampleTimeBlocks, getSampleResources } from '../data/sampleData';

// Action 类型
type Action =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_TIME_BLOCKS'; payload: TimeBlock[] }
  | { type: 'ADD_TIME_BLOCK'; payload: TimeBlock }
  | { type: 'UPDATE_TIME_BLOCK'; payload: TimeBlock }
  | { type: 'DELETE_TIME_BLOCK'; payload: string }
  | { type: 'SET_RESOURCES'; payload: Resource[] }
  | { type: 'SET_CONFLICTS'; payload: Conflict[] }
  | { type: 'SET_SELECTED_DATE'; payload: string }
  | { type: 'SET_VIEW_MODE'; payload: 'day' | 'week' | 'month' }
  | { type: 'LOAD_SAMPLE_DATA' }
  | { type: 'RESET_DATA' }
  | { type: 'IMPORT_DATA'; payload: { tasks: Task[]; timeBlocks: TimeBlock[]; resources: Resource[] } };

// 初始状态
const getInitialState = (): AppState => {
  const savedTasks = taskStorage.get();
  const savedTimeBlocks = timeBlockStorage.get();
  const savedResources = resourceStorage.get();
  
  const tasks = savedTasks.length > 0 ? savedTasks : [];
  const timeBlocks = savedTimeBlocks.length > 0 ? savedTimeBlocks : [];
  const resources = savedResources.length > 0 ? savedResources : [];
  
  const conflicts = detectTimeConflicts(tasks, timeBlocks);
  
  return {
    tasks,
    timeBlocks,
    conflicts,
    resources,
    selectedDate: new Date().toISOString().split('T')[0],
    viewMode: 'week',
  };
};

// Reducer
const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, conflicts: detectTimeConflicts(action.payload, state.timeBlocks) };
    case 'ADD_TASK':
      const newTasks = [...state.tasks, action.payload];
      return { ...state, tasks: newTasks, conflicts: detectTimeConflicts(newTasks, state.timeBlocks) };
    case 'UPDATE_TASK':
      const updatedTasks = state.tasks.map(t => t.id === action.payload.id ? action.payload : t);
      return { ...state, tasks: updatedTasks, conflicts: detectTimeConflicts(updatedTasks, state.timeBlocks) };
    case 'DELETE_TASK':
      const filteredTasks = state.tasks.filter(t => t.id !== action.payload);
      return { ...state, tasks: filteredTasks, conflicts: detectTimeConflicts(filteredTasks, state.timeBlocks) };
    case 'SET_TIME_BLOCKS':
      return { ...state, timeBlocks: action.payload };
    case 'ADD_TIME_BLOCK':
      return { ...state, timeBlocks: [...state.timeBlocks, action.payload] };
    case 'UPDATE_TIME_BLOCK':
      return { ...state, timeBlocks: state.timeBlocks.map(tb => tb.id === action.payload.id ? action.payload : tb) };
    case 'DELETE_TIME_BLOCK':
      return { ...state, timeBlocks: state.timeBlocks.filter(tb => tb.id !== action.payload) };
    case 'SET_RESOURCES':
      return { ...state, resources: action.payload };
    case 'SET_CONFLICTS':
      return { ...state, conflicts: action.payload };
    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload };
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };
    case 'LOAD_SAMPLE_DATA':
      const sampleTasks = getSampleTasks();
      const sampleTimeBlocks = getSampleTimeBlocks();
      const sampleResources = getSampleResources();
      return {
        ...state,
        tasks: sampleTasks,
        timeBlocks: sampleTimeBlocks,
        resources: sampleResources,
        conflicts: detectTimeConflicts(sampleTasks, sampleTimeBlocks),
      };
    case 'RESET_DATA':
      return {
        ...state,
        tasks: [],
        timeBlocks: [],
        resources: [],
        conflicts: [],
      };
    case 'IMPORT_DATA':
      return {
        ...state,
        tasks: action.payload.tasks,
        timeBlocks: action.payload.timeBlocks,
        resources: action.payload.resources,
        conflicts: detectTimeConflicts(action.payload.tasks, action.payload.timeBlocks),
      };
    default:
      return state;
  }
};

// Context 类型
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  // 便捷方法
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  addTimeBlock: (timeBlock: Omit<TimeBlock, 'id'>) => void;
  updateTimeBlock: (timeBlock: TimeBlock) => void;
  deleteTimeBlock: (id: string) => void;
  loadSampleData: () => void;
  resetData: () => void;
  exportData: () => { tasks: Task[]; timeBlocks: TimeBlock[]; resources: Resource[] };
  importData: (data: { tasks: Task[]; timeBlocks: TimeBlock[]; resources: Resource[] }) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider 组件
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, getInitialState());
  
  // 持久化到 localStorage
  useEffect(() => {
    taskStorage.set(state.tasks);
  }, [state.tasks]);
  
  useEffect(() => {
    timeBlockStorage.set(state.timeBlocks);
  }, [state.timeBlocks]);
  
  useEffect(() => {
    resourceStorage.set(state.resources);
  }, [state.resources]);
  
  // 便捷方法
  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...task,
      id: generateId('task'),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  }, []);
  
  const updateTask = useCallback((task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: { ...task, updatedAt: new Date().toISOString() } });
  }, []);
  
  const deleteTask = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);
  
  const addTimeBlock = useCallback((timeBlock: Omit<TimeBlock, 'id'>) => {
    const newTimeBlock: TimeBlock = {
      ...timeBlock,
      id: generateId('tb'),
    };
    dispatch({ type: 'ADD_TIME_BLOCK', payload: newTimeBlock });
  }, []);
  
  const updateTimeBlock = useCallback((timeBlock: TimeBlock) => {
    dispatch({ type: 'UPDATE_TIME_BLOCK', payload: timeBlock });
  }, []);
  
  const deleteTimeBlock = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TIME_BLOCK', payload: id });
  }, []);
  
  const loadSampleData = useCallback(() => {
    dispatch({ type: 'LOAD_SAMPLE_DATA' });
  }, []);
  
  const resetData = useCallback(() => {
    dispatch({ type: 'RESET_DATA' });
  }, []);
  
  const exportData = useCallback(() => ({
    tasks: state.tasks,
    timeBlocks: state.timeBlocks,
    resources: state.resources,
  }), [state.tasks, state.timeBlocks, state.resources]);
  
  const importData = useCallback((data: { tasks: Task[]; timeBlocks: TimeBlock[]; resources: Resource[] }) => {
    dispatch({ type: 'IMPORT_DATA', payload: data });
  }, []);
  
  const value: AppContextType = {
    state,
    dispatch,
    addTask,
    updateTask,
    deleteTask,
    addTimeBlock,
    updateTimeBlock,
    deleteTimeBlock,
    loadSampleData,
    resetData,
    exportData,
    importData,
  };
  
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Hook
export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
