import React from 'react';
import { Calendar, Clock, CheckCircle, AlertCircle, TrendingUp, FileText, Video, Mic, Share2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getContentTypeColor, getUpcomingTasks, calculateCompletionRate, formatDate } from '../../utils/helpers';
import ConflictPanel from './ConflictPanel';
import type { ContentType } from '../../types';

interface DashboardProps {
  onTabChange: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onTabChange }) => {
  const { state } = useApp();
  const { tasks, timeBlocks, conflicts } = state;

  const upcomingTasks = getUpcomingTasks(tasks, 7);
  const completionRate = calculateCompletionRate(tasks);
  const todayTasks = tasks.filter(t => {
    const today = new Date().toISOString().split('T')[0];
    return t.scheduledDate === today;
  });

  const contentTypeIcons: Record<ContentType, React.ElementType> = {
    article: FileText,
    video: Video,
    podcast: Mic,
    social: Share2,
  };

  const stats = [
    {
      label: '总任务',
      value: tasks.length,
      icon: Calendar,
      color: 'bg-blue-500',
      onClick: () => onTabChange('calendar'),
    },
    {
      label: '时间块',
      value: timeBlocks.length,
      icon: Clock,
      color: 'bg-violet-500',
      onClick: () => onTabChange('timeblocks'),
    },
    {
      label: '完成率',
      value: `${completionRate}%`,
      icon: CheckCircle,
      color: 'bg-emerald-500',
      onClick: () => onTabChange('stats'),
    },
    {
      label: '提醒',
      value: conflicts.length,
      icon: AlertCircle,
      color: conflicts.length > 0 ? 'bg-red-500' : 'bg-gray-400',
      onClick: () => {},
    },
  ];

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">概览</h2>
        <p className="text-sm text-gray-500 mt-1">查看你的创作节奏概览</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <button
            key={index}
            onClick={stat.onClick}
            className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${stat.color} bg-opacity-10`}>
                <stat.icon className={`w-5 h-5 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">今日任务</h3>
            <button
              onClick={() => onTabChange('calendar')}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              查看全部
            </button>
          </div>
          {todayTasks.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>今天没有安排任务</p>
            </div>
          ) : (
            <div className="space-y-2">
              {todayTasks.map(task => {
                const Icon = contentTypeIcons[task.contentType];
                const color = getContentTypeColor(task.contentType);
                return (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div
                      className="p-1.5 rounded"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                      <p className="text-xs text-gray-500">
                        {task.status === 'published' ? '已完成' : 
                         task.status === 'scheduled' ? '已排期' : '草稿'}
                      </p>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${
                      task.priority === 'high' ? 'bg-red-500' :
                      task.priority === 'medium' ? 'bg-amber-500' : 'bg-gray-400'
                    }`} />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">即将到来</h3>
            <span className="text-sm text-gray-500">未来7天</span>
          </div>
          {upcomingTasks.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>未来7天没有安排</p>
            </div>
          ) : (
            <div className="space-y-2">
              {upcomingTasks.slice(0, 5).map(task => {
                const Icon = contentTypeIcons[task.contentType];
                const color = getContentTypeColor(task.contentType);
                return (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div
                      className="p-1.5 rounded"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                      <p className="text-xs text-gray-500">{formatDate(task.scheduledDate)}</p>
                    </div>
                  </div>
                );
              })}
              {upcomingTasks.length > 5 && (
                <p className="text-center text-sm text-gray-500 py-2">
                  还有 {upcomingTasks.length - 5} 个任务...
                </p>
              )}
            </div>
          )}
        </div>

        {/* Conflicts */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">冲突检测</h3>
          <ConflictPanel />
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">快速操作</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => onTabChange('calendar')}
              className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-center transition-colors"
            >
              <Calendar className="w-6 h-6 mx-auto mb-2 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">查看日历</span>
            </button>
            <button
              onClick={() => onTabChange('timeblocks')}
              className="p-4 bg-violet-50 hover:bg-violet-100 rounded-lg text-center transition-colors"
            >
              <Clock className="w-6 h-6 mx-auto mb-2 text-violet-600" />
              <span className="text-sm font-medium text-violet-900">管理时间块</span>
            </button>
            <button
              onClick={() => onTabChange('stats')}
              className="p-4 bg-emerald-50 hover:bg-emerald-100 rounded-lg text-center transition-colors"
            >
              <TrendingUp className="w-6 h-6 mx-auto mb-2 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-900">查看统计</span>
            </button>
            <button
              onClick={() => onTabChange('calendar')}
              className="p-4 bg-amber-50 hover:bg-amber-100 rounded-lg text-center transition-colors"
            >
              <FileText className="w-6 h-6 mx-auto mb-2 text-amber-600" />
              <span className="text-sm font-medium text-amber-900">新建任务</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
