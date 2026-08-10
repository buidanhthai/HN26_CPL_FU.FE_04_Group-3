import React, { useState } from 'react';
import type { Task } from '../../../types/task.types';
import { TaskHistoryTimeline } from './TaskHistoryTimeline';
import { TaskCompleteForm } from './TaskCompleteForm';

interface TaskCardProps {
  task: Task;
  userRole?: string;
  userId?: number;
  onClaim: (id: number) => void;
  onComplete: (id: number, completionNote?: string, evidenceImageUrl?: string) => void;
  onUnassign: (id: number) => void;
  onDelete: (id: number) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task: t,
  userRole,
  userId,
  onClaim,
  onComplete,
  onUnassign,
  onDelete,
}) => {
  const [showCompleteForm, setShowCompleteForm] = useState(false);
  const [showLogs, setShowLogs] = useState(false);

  const isCompleted = t.taskStatus === 'Completed';
  const isAssignedToMe = t.assignedStaff?.id === userId;
  const hasOwner = !!t.assignedStaff;

  // Derived Status Rule: Compare timestamps in real-time
  const now = Date.now();
  const deadlineTime = t.deadline ? new Date(t.deadline).getTime() : 0;
  const isOverdue = t.deadline && deadlineTime < now && !isCompleted;
  
  // SLA alert threshold: 15 mins for customer requests, 30 mins for normal tasks
  const thresholdMs = t.isCustomerRequest ? 15 * 60 * 1000 : 30 * 60 * 1000;
  const isNearDeadline = t.deadline && !isCompleted && !isOverdue && (deadlineTime - now <= thresholdMs);

  // Compute card border and backgrounds
  let borderStyle = '1px solid var(--border-color)';
  let bgStyle = 'var(--background-color)';
  let cardClass = 'task-item';

  if (isCompleted) {
    bgStyle = 'rgba(111, 78, 55, 0.05)';
    cardClass += ' task-item-completed';
  } else if (isOverdue) {
    borderStyle = '2px solid #ef4444';
    bgStyle = 'rgba(239, 68, 68, 0.05)';
    cardClass += ' task-card-overdue';
  } else if (isNearDeadline) {
    borderStyle = '2px solid #d97706';
    bgStyle = 'rgba(217, 119, 6, 0.04)';
  }

  const shadowStyle = isCompleted 
    ? 'none' 
    : '0 4px 6px -1px rgba(60,42,33,0.04), 0 2px 4px -1px rgba(60,42,33,0.02)';

  return (
    <div 
      className={cardClass}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 20px',
        borderRadius: '12px',
        backgroundColor: bgStyle,
        border: borderStyle,
        boxShadow: shadowStyle,
        transition: 'all 0.2s ease-in-out',
        opacity: isCompleted ? 0.75 : 1,
        position: 'relative'
      }}
    >
      <style>{`
        @keyframes pulseBorder {
          0% { border-color: #ef4444; box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.2); }
          70% { border-color: #f87171; box-shadow: 0 0 0 4px rgba(239, 68, 68, 0); }
          100% { border-color: #ef4444; box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
        .task-card-overdue {
          animation: pulseBorder 2s infinite;
        }
      `}</style>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        <div className="flex items-center gap-2 flex-wrap">
          {t.isCustomerRequest ? (
            <span className="task-item-category" style={{
              padding: '4px 8px',
              backgroundColor: t.customerRequestType === 'INCIDENT' ? 'rgba(224, 122, 95, 0.12)' : 'rgba(212, 163, 115, 0.12)',
              border: `1px solid ${t.customerRequestType === 'INCIDENT' ? '#e07a5f' : '#d4a373'}`,
              borderRadius: '4px',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              color: t.customerRequestType === 'INCIDENT' ? '#e07a5f' : '#d4a373'
            }}>
              {t.customerRequestType === 'INCIDENT' ? '⚠️ SỰ CỐ KHÁCH BÁO' : '🛎️ YÊU CẦU DỊCH VỤ'}
            </span>
          ) : (
            <span className="task-item-category" style={{
              padding: '4px 8px',
              backgroundColor: 'var(--surface-color)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              color: 'var(--secondary-text)'
            }}>
              {t.taskCategory}
            </span>
          )}
          
          <span className={`badge badge-${t.taskStatus.toLowerCase().replace('_', '')} text-xs font-semibold px-2 py-0.5 rounded border ${
            t.taskStatus === 'Unassigned' 
              ? 'bg-red-50 text-red-700 border-red-200' 
              : t.taskStatus === 'In_Progress' 
              ? 'bg-sky-50 text-sky-700 border-sky-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          }`}>
            {t.taskStatus === 'Unassigned' ? 'Chưa nhận' : t.taskStatus === 'In_Progress' ? 'Đang làm' : 'Hoàn thành'}
          </span>

          <span className={`badge text-xs priority-${t.priority.toLowerCase()} font-bold px-2 py-0.5 rounded border`}>
            {t.priority}
          </span>

          {/* Staffing Status Badges */}
          {!isCompleted && (() => {
            const currentAllocated = t.assignedStaffCount !== undefined ? t.assignedStaffCount : (t.assignedStaff ? 1 : 0);
            return currentAllocated < t.requiredStaffCount ? (
              <span className="badge bg-rose-50 text-rose-750 border border-rose-200 text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
                🚨 THIẾU NGƯỜI ({currentAllocated}/{t.requiredStaffCount})
              </span>
            ) : (
              <span className="badge bg-emerald-50 text-emerald-750 border border-emerald-200 text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
                ✅ ĐỦ NGƯỜI ({currentAllocated}/{t.requiredStaffCount})
              </span>
            );
          })()}

          {/* Time Warning Badges (Derived Status) */}
          {isOverdue && (
            <span className="badge bg-red-100 text-red-700 border border-red-300 text-xs font-bold px-2 py-0.5 rounded animate-pulse">
              {t.isCustomerRequest ? '🚨 TRỄ HẠN SLA' : '🚨 QUÁ HẠN'}
            </span>
          )}
          {isNearDeadline && (
            <span className="badge bg-amber-100 text-amber-700 border border-amber-300 text-xs font-bold px-2 py-0.5 rounded animate-pulse">
              {t.isCustomerRequest ? '⏳ SẮP TRỄ SLA (<15ph)' : '⏳ SẮP TRỄ HẠN'}
            </span>
          )}
        </div>

        <div style={{
          fontWeight: '600',
          fontSize: '0.95rem',
          color: 'var(--primary-text)',
          textDecoration: isCompleted ? 'line-through' : 'none'
        }}>
          {t.taskDescription}
        </div>
        
        <div className="text-xs text-[var(--secondary-text)]">
          {t.isCustomerRequest ? (
            <>
              👤 Khách hàng: <strong style={{ color: 'var(--primary-text)' }}>{t.customerName}</strong>
              {t.roomNumber ? ` | 📍 Phòng: ${t.roomNumber}` : ''}
              {t.bookingId ? ` | Mã đơn: #${t.bookingId}` : ''}
            </>
          ) : (
            <>
              {t.roomNumber ? `📍 Phòng: ${t.roomNumber} | ` : ''} 
              Mã đơn: #{t.bookingId}
            </>
          )}
          {t.deadline ? ` | ⏱️ Hạn chót: ${new Date(t.deadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}` : ''}
        </div>

        {hasOwner && (
          <div className="flex items-center gap-2 mt-1">
            <div className="w-5 h-5 rounded-full bg-amber-600 flex items-center justify-center text-[10px] text-white font-bold">
              {t.assignedStaff?.fullName.substring(0, 2).toUpperCase()}
            </div>
            <span className="text-xs text-amber-650 font-semibold">
              {isAssignedToMe ? 'Bạn đang thực hiện' : t.assignedStaff?.fullName}
            </span>
          </div>
        )}

        <div style={{ marginTop: '8px' }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowLogs(!showLogs);
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-color, #4f3d2f)',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              padding: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span>{showLogs ? 'Ẩn lịch sử 📋' : 'Xem lịch sử thao tác 📋'}</span>
          </button>
          {showLogs && <TaskHistoryTimeline logs={t.taskLogs} />}
        </div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end', minWidth: '120px' }}>
        {t.taskStatus === 'Unassigned' && (userRole === 'STAFF' || userRole === 'ADMIN') && (
          <button 
            onClick={() => onClaim(t.id)}
            className="btn btn-primary text-xs cursor-pointer font-bold"
            style={{ padding: '6px 12px', borderRadius: '6px' }}
          >
            Nhận việc
          </button>
        )}

        {t.taskStatus === 'In_Progress' && isAssignedToMe && !showCompleteForm && (
          <div className="flex gap-2">
            <button 
              onClick={() => onUnassign(t.id)}
              className="btn btn-secondary text-xs cursor-pointer"
              style={{ padding: '6px 12px', borderRadius: '6px' }}
            >
              Trả việc
            </button>
            <button 
              onClick={() => setShowCompleteForm(true)}
              className="btn btn-primary text-xs cursor-pointer font-bold"
              style={{ padding: '6px 12px', borderRadius: '6px' }}
            >
              Hoàn thành
            </button>
          </div>
        )}

        {showCompleteForm && (
          <TaskCompleteForm
            taskId={t.id}
            onCancel={() => setShowCompleteForm(false)}
            onConfirm={(taskId, note, img) => {
              onComplete(taskId, note, img);
              setShowCompleteForm(false);
            }}
          />
        )}

        {/* Delete option strictly restricted to ADMIN role */}
        {userRole === 'ADMIN' && (
          <button 
            onClick={() => onDelete(t.id)}
            className="text-xs mt-1 text-red-600 hover:text-red-800 cursor-pointer font-semibold"
            style={{ background: 'none', border: 'none' }}
          >
            Xóa
          </button>
        )}
      </div>
    </div>
  );
};
