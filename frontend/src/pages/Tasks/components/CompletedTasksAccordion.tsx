import React, { useState } from 'react';
import type { Task } from '../../../types/task.types';
import { TaskCard } from './TaskCard';

interface CompletedTasksAccordionProps {
  completedTasks: Task[];
  userRole?: string;
  userId?: number;
  onClaim: (id: number) => void;
  onComplete: (id: number, completionNote?: string, evidenceImageUrl?: string) => void;
  onUnassign: (id: number) => void;
  onDelete: (id: number) => void;
}

export const CompletedTasksAccordion: React.FC<CompletedTasksAccordionProps> = ({
  completedTasks,
  userRole,
  userId,
  onClaim,
  onComplete,
  onUnassign,
  onDelete,
}) => {
  const [showCompletedList, setShowCompletedList] = useState(false);

  if (completedTasks.length === 0) return null;

  return (
    <div style={{ marginTop: '24px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
      <button
        onClick={() => setShowCompletedList(!showCompletedList)}
        className="flex items-center gap-2"
        style={{
          padding: '8px 16px',
          borderRadius: '8px',
          backgroundColor: 'var(--background-color)',
          border: '1px solid var(--border-color)',
          color: 'var(--secondary-text)',
          fontSize: '0.8rem',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        <span>✅ Lịch sử nhiệm vụ đã hoàn thành ({completedTasks.length})</span>
        <i className={`fa-solid ${showCompletedList ? 'fa-chevron-up' : 'fa-chevron-down'}`} style={{ fontSize: '0.7rem' }}></i>
      </button>

      {showCompletedList && (
        <div className="task-list mt-4" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {completedTasks.map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              userRole={userRole}
              userId={userId}
              onClaim={onClaim}
              onComplete={onComplete}
              onUnassign={onUnassign}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};
