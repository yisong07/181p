import React from 'react';
import { Calendar, Download, Upload, RotateCcw, Database, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { exportToJson, importFromJson } from '../../utils/helpers';
import { APP_VERSION } from '../../data/constants';

const Header: React.FC = () => {
  const { state, exportData, importData, loadSampleData, resetData } = useApp();
  const hasConflicts = state.conflicts.length > 0;
  const errorCount = state.conflicts.filter(c => c.severity === 'error').length;
  
  const handleExport = () => {
    const data = {
      version: APP_VERSION,
      exportDate: new Date().toISOString(),
      ...exportData(),
    };
    const filename = `creator-rhythm-backup-${new Date().toISOString().split('T')[0]}.json`;
    exportToJson(data, filename);
  };
  
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    try {
      const data = await importFromJson<{ tasks: []; timeBlocks: []; resources: [] }>(file);
      if (data.tasks && data.timeBlocks) {
        importData({
          tasks: data.tasks,
          timeBlocks: data.timeBlocks,
          resources: data.resources || [],
        });
        alert('数据导入成功！');
      } else {
        alert('文件格式不正确');
      }
    } catch (error) {
      alert('导入失败：' + (error as Error).message);
    }
    e.target.value = '';
  };
  
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-violet-600 p-2 rounded-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">创作者发布节奏表</h1>
              <p className="text-xs text-gray-500">v{APP_VERSION}</p>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* 冲突提示 */}
            {hasConflicts && (
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium ${
                errorCount > 0 ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'
              }`}>
                <AlertCircle className="w-4 h-4" />
                <span>{state.conflicts.length} 个提醒</span>
              </div>
            )}
            
            {/* 加载示例数据 */}
            {state.tasks.length === 0 && (
              <button
                onClick={loadSampleData}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <Database className="w-4 h-4" />
                加载示例
              </button>
            )}
            
            {/* 导入 */}
            <label className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors">
              <Upload className="w-4 h-4" />
              导入
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
            
            {/* 导出 */}
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              导出
            </button>
            
            {/* 重置 */}
            <button
              onClick={() => {
                if (confirm('确定要清空所有数据吗？此操作不可恢复。')) {
                  resetData();
                }
              }}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              重置
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
