import React from 'react';
import { AlertTriangle, AlertCircle, X, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils/helpers';

const ConflictPanel: React.FC = () => {
  const { state } = useApp();
  const { conflicts, tasks } = state;

  const getTaskTitle = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    return task?.title || '未知任务';
  };

  if (conflicts.length === 0) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <div>
            <h3 className="font-medium text-emerald-900">一切正常</h3>
            <p className="text-sm text-emerald-700">没有发现冲突或风险</p>
          </div>
        </div>
      </div>
    );
  }

  const errorCount = conflicts.filter(c => c.severity === 'error').length;
  const warningCount = conflicts.filter(c => c.severity === 'warning').length;

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className={`border rounded-lg p-4 ${
        errorCount > 0 ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'
      }`}>
        <div className="flex items-center gap-3">
          {errorCount > 0 ? (
            <AlertCircle className="w-5 h-5 text-red-600" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-600" />
          )}
          <div>
            <h3 className={`font-medium ${errorCount > 0 ? 'text-red-900' : 'text-amber-900'}`}>
              发现 {conflicts.length} 个提醒
            </h3>
            <p className={`text-sm ${errorCount > 0 ? 'text-red-700' : 'text-amber-700'}`}>
              {errorCount > 0 && `${errorCount} 个错误需要处理`}
              {warningCount > 0 && `${warningCount} 个警告建议关注`}
            </p>
          </div>
        </div>
      </div>

      {/* Conflict List */}
      <div className="space-y-2">
        {conflicts.map(conflict => (
          <div
            key={conflict.id}
            className={`p-4 rounded-lg border ${
              conflict.severity === 'error'
                ? 'bg-red-50 border-red-200'
                : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="flex items-start gap-3">
              {conflict.severity === 'error' ? (
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
              )}
              <div className="flex-1">
                <p className={`text-sm font-medium ${
                  conflict.severity === 'error' ? 'text-red-900' : 'text-amber-900'
                }`}>
                  {conflict.message}
                </p>
                {conflict.taskId1 && (
                  <p className={`text-xs mt-1 ${
                    conflict.severity === 'error' ? 'text-red-700' : 'text-amber-700'
                  }`}>
                    相关任务: {getTaskTitle(conflict.taskId1)}
                  </p>
                )}
                <p className={`text-xs mt-1 ${
                  conflict.severity === 'error' ? 'text-red-600' : 'text-amber-600'
                }`}>
                  {formatDate(conflict.createdAt, 'yyyy-MM-dd HH:mm')}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConflictPanel;
