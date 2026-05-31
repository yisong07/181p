import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, parseISO } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { useApp } from '../../context/AppContext';
import { getContentTypeColor, groupTasksByDate } from '../../utils/helpers';
import TaskModal from '../Task/TaskModal';
import type { Task } from '../../types';

const CalendarView: React.FC = () => {
  const { state, dispatch } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  // 获取月份的所有日期
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  // 获取星期标题
  const weekDays = ['一', '二', '三', '四', '五', '六', '日'];
  
  // 按日期分组任务
  const tasksByDate = groupTasksByDate(state.tasks);
  
  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const handleToday = () => setCurrentDate(new Date());
  
  const handleDateClick = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    setSelectedDate(dateStr);
    dispatch({ type: 'SET_SELECTED_DATE', payload: dateStr });
  };
  
  const handleAddTask = (date: string) => {
    setSelectedDate(date);
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };
  
  const handleEditTask = (task: Task, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };
  
  return (
    <div className="h-full flex flex-col">
      {/* 日历头部 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {format(currentDate, 'yyyy年 M月', { locale: zhCN })}
          </h2>
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleToday}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              今天
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <button
          onClick={() => handleAddTask(new Date().toISOString().split('T')[0])}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          新建任务
        </button>
      </div>
      
      {/* 星期标题 */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-t-lg overflow-hidden">
        {weekDays.map(day => (
          <div key={day} className="bg-gray-50 py-2 text-center text-sm font-medium text-gray-600">
            周{day}
          </div>
        ))}
      </div>
      
      {/* 日历网格 */}
      <div className="flex-1 grid grid-cols-7 gap-px bg-gray-200 border-x border-b border-gray-200 rounded-b-lg overflow-hidden">
        {days.map(day => {
          const dateStr = day.toISOString().split('T')[0];
          const dayTasks = tasksByDate[dateStr] || [];
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isTodayDate = isToday(day);
          const isSelected = state.selectedDate === dateStr;
          
          return (
            <div
              key={dateStr}
              onClick={() => handleDateClick(day)}
              className={`min-h-[100px] bg-white p-2 cursor-pointer transition-colors hover:bg-gray-50 ${
                !isCurrentMonth ? 'bg-gray-50/50' : ''
              } ${isSelected ? 'ring-2 ring-blue-500 ring-inset' : ''}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-sm font-medium ${
                  isTodayDate ? 'bg-blue-600 text-white w-6 h-6 flex items-center justify-center rounded-full' :
                  isCurrentMonth ? 'text-gray-900' : 'text-gray-400'
                }`}>
                  {format(day, 'd')}
                </span>
                {dayTasks.length > 0 && (
                  <span className="text-xs text-gray-500">{dayTasks.length}</span>
                )}
              </div>
              
              {/* 任务列表 */}
              <div className="space-y-1">
                {dayTasks.slice(0, 3).map(task => (
                  <div
                    key={task.id}
                    onClick={(e) => handleEditTask(task, e)}
                    className="text-xs px-1.5 py-0.5 rounded truncate cursor-pointer hover:opacity-80"
                    style={{
                      backgroundColor: `${getContentTypeColor(task.contentType)}20`,
                      borderLeft: `2px solid ${getContentTypeColor(task.contentType)}`,
                    }}
                    title={task.title}
                  >
                    {task.title}
                  </div>
                ))}
                {dayTasks.length > 3 && (
                  <div className="text-xs text-gray-500 px-1.5">
                    +{dayTasks.length - 3} 更多
                  </div>
                )}
              </div>
              
              {/* 添加按钮 */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddTask(dateStr);
                }}
                className="mt-1 opacity-0 group-hover:opacity-100 w-full flex items-center justify-center py-1 text-gray-400 hover:text-blue-600 transition-opacity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
      
      {/* 任务弹窗 */}
      {isTaskModalOpen && (
        <TaskModal
          isOpen={isTaskModalOpen}
          onClose={() => setIsTaskModalOpen(false)}
          task={editingTask}
          defaultDate={selectedDate || new Date().toISOString().split('T')[0]}
        />
      )}
    </div>
  );
};

export default CalendarView;
