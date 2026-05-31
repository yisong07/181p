import React from 'react';
import { LayoutDashboard, Calendar as CalendarIcon, Clock, BarChart3, Settings, FileText, Video, Mic, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getContentTypeColor } from '../../utils/helpers';
import type { ContentType } from '../../types';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const { state } = useApp();
  
  // 统计各类型任务数量
  const typeCount = state.tasks.reduce((acc, task) => {
    acc[task.contentType] = (acc[task.contentType] || 0) + 1;
    return acc;
  }, {} as Record<ContentType, number>);
  
  const menuItems = [
    { id: 'dashboard', label: '概览', icon: LayoutDashboard },
    { id: 'calendar', label: '日历', icon: CalendarIcon },
    { id: 'timeblocks', label: '时间块', icon: Clock },
    { id: 'stats', label: '统计', icon: BarChart3 },
  ];
  
  const contentTypes: { type: ContentType; label: string; icon: React.ElementType }[] = [
    { type: 'article', label: '文章', icon: FileText },
    { type: 'video', label: '视频', icon: Video },
    { type: 'podcast', label: '播客', icon: Mic },
    { type: 'social', label: '社媒', icon: Share2 },
  ];
  
  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 min-h-[calc(100vh-64px)]">
      <div className="p-4">
        {/* 主导航 */}
        <nav className="space-y-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
        
        {/* 内容类型统计 */}
        <div className="mt-8">
          <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            内容分布
          </h3>
          <div className="mt-2 space-y-1">
            {contentTypes.map(({ type, label, icon: Icon }) => (
              <div
                key={type}
                className="flex items-center justify-between px-3 py-2 text-sm text-gray-600"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: getContentTypeColor(type) }}
                  />
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </div>
                <span className="font-medium text-gray-900">
                  {typeCount[type] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* 状态统计 */}
        <div className="mt-8">
          <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            任务状态
          </h3>
          <div className="mt-2 space-y-1">
            {[
              { status: 'draft', label: '草稿', color: 'bg-gray-400' },
              { status: 'scheduled', label: '已排期', color: 'bg-blue-500' },
              { status: 'published', label: '已发布', color: 'bg-emerald-500' },
              { status: 'cancelled', label: '已取消', color: 'bg-red-500' },
            ].map(({ status, label, color }) => {
              const count = state.tasks.filter(t => t.status === status).length;
              return (
                <div
                  key={status}
                  className="flex items-center justify-between px-3 py-2 text-sm text-gray-600"
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${color}`} />
                    <span>{label}</span>
                  </div>
                  <span className="font-medium text-gray-900">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* 快捷信息 */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-medium text-blue-900">本周概览</h4>
          <div className="mt-2 space-y-1 text-sm text-blue-700">
            <p>总任务: {state.tasks.length}</p>
            <p>时间块: {state.timeBlocks.length}</p>
            <p>待处理: {state.tasks.filter(t => t.status === 'draft').length}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
