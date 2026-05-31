import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { FileText, Video, Mic, Share2, CheckCircle, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getContentTypeColor, calculateCompletionRate, groupTasksByType, groupTasksByDate, formatDate } from '../../utils/helpers';
import { CONTENT_TYPES, STATUSES } from '../../data/constants';
import type { ContentType } from '../../types';

const StatisticsView: React.FC = () => {
  const { state } = useApp();
  const { tasks } = state;

  // 内容类型统计
  const typeData = CONTENT_TYPES.map(({ type, label }) => ({
    name: label,
    value: tasks.filter(t => t.contentType === type).length,
    color: getContentTypeColor(type as ContentType),
  })).filter(d => d.value > 0);

  // 状态统计
  const statusData = STATUSES.map(({ value, label, color }) => ({
    name: label,
    value: tasks.filter(t => t.status === value).length,
    color,
  })).filter(d => d.value > 0);

  // 月度趋势（最近6个月）
  const getMonthlyData = () => {
    const months: { name: string; count: number }[] = [];
    const today = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const monthName = d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'short' });
      
      const count = tasks.filter(t => t.scheduledDate.startsWith(monthKey)).length;
      months.push({ name: monthName, count });
    }
    
    return months;
  };

  const monthlyData = getMonthlyData();

  // 本周每日统计
  const getWeeklyData = () => {
    const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    const today = new Date();
    const currentDay = today.getDay() || 7;
    
    return days.map((dayName, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - currentDay + index + 1);
      const dateStr = date.toISOString().split('T')[0];
      
      return {
        name: dayName,
        count: tasks.filter(t => t.scheduledDate === dateStr).length,
      };
    });
  };

  const weeklyData = getWeeklyData();

  // 关键指标
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'published').length;
  const scheduledTasks = tasks.filter(t => t.status === 'scheduled').length;
  const draftTasks = tasks.filter(t => t.status === 'draft').length;
  const completionRate = calculateCompletionRate(tasks);
  const upcomingTasks = tasks.filter(t => {
    const today = new Date().toISOString().split('T')[0];
    return t.scheduledDate >= today && t.status !== 'published' && t.status !== 'cancelled';
  }).length;

  const contentTypeIcons: Record<ContentType, React.ElementType> = {
    article: FileText,
    video: Video,
    podcast: Mic,
    social: Share2,
  };

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">数据统计</h2>
        <p className="text-sm text-gray-500 mt-1">查看你的创作数据分析</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">总任务</p>
              <p className="text-2xl font-bold text-gray-900">{totalTasks}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">已完成</p>
              <p className="text-2xl font-bold text-gray-900">{completedTasks}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">待处理</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingTasks}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">完成率</p>
              <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 内容类型分布 */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">内容类型分布</h3>
          {typeData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-400">
              暂无数据
            </div>
          )}
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {typeData.map(item => (
              <div key={item.name} className="flex items-center gap-1 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-gray-600">{item.name}</span>
                <span className="text-gray-900 font-medium">({item.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* 任务状态分布 */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">任务状态分布</h3>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-400">
              暂无数据
            </div>
          )}
        </div>

        {/* 月度趋势 */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">月度趋势</h3>
          {monthlyData.some(d => d.count > 0) ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-400">
              暂无数据
            </div>
          )}
        </div>

        {/* 本周分布 */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">本周分布</h3>
          {weeklyData.some(d => d.count > 0) ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-400">
              暂无数据
            </div>
          )}
        </div>
      </div>

      {/* Content Type Details */}
      <div className="mt-6 bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">各类型详情</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CONTENT_TYPES.map(({ type, label }) => {
            const Icon = contentTypeIcons[type];
            const color = getContentTypeColor(type);
            const count = tasks.filter(t => t.contentType === type).length;
            const completed = tasks.filter(t => t.contentType === type && t.status === 'published').length;
            
            return (
              <div key={type} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-5 h-5" style={{ color }} />
                  <span className="font-medium text-gray-900">{label}</span>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">总数</span>
                    <span className="font-medium">{count}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">已完成</span>
                    <span className="font-medium text-emerald-600">{completed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">完成率</span>
                    <span className="font-medium">
                      {count > 0 ? Math.round((completed / count) * 100) : 0}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatisticsView;
