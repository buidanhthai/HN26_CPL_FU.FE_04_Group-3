import React, { useState, useEffect } from 'react';
import type { Task } from '../../../types/task.types';
import { TaskCard } from './TaskCard';
import { CompletedTasksAccordion } from './CompletedTasksAccordion';
import { TaskPoolPagination } from './TaskPoolPagination';

interface TaskPoolProps {
  tasks: Task[];
  loading: boolean;
  userRole?: string;
  userId?: number;
  onClaim: (id: number) => void;
  onComplete: (id: number, completionNote?: string, evidenceImageUrl?: string) => void;
  onUnassign: (id: number) => void;
  onDelete: (id: number) => void;
}

const getPriorityWeight = (p: string) => {
  const upper = (p || '').toUpperCase();
  if (upper.includes('URGENT')) return 4;
  if (upper.includes('HIGH')) return 3;
  if (upper.includes('MED')) return 2;
  if (upper.includes('LOW')) return 1;
  return 0;
};

export const TaskPool: React.FC<TaskPoolProps> = ({
  tasks,
  loading,
  userRole,
  userId,
  onClaim,
  onComplete,
  onUnassign,
  onDelete,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset pagination to first page when tasks list updates (filters/search)
  useEffect(() => {
    setCurrentPage(1);
  }, [tasks]);

  if (loading) {
    return (
      <div className="panel-card" style={{ display: 'flex', justifyContent: 'center', padding: '40px 0' }}>
        <div className="spinner" style={{ width: '30px', height: '30px', border: '3px solid rgba(0,0,0,0.1)', borderTop: '3px solid var(--accent-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  // Filter Active vs Completed Tasks
  const activeTasks = tasks.filter((t) => t.taskStatus !== 'Completed');
  const completedTasks = tasks.filter((t) => t.taskStatus === 'Completed');

  // Sort Active Tasks by Priority (highest first), then by oldest deadline/creation time
  const sortedActiveTasks = [...activeTasks].sort((a, b) => {
    const pA = getPriorityWeight(a.priority);
    const pB = getPriorityWeight(b.priority);
    if (pA !== pB) return pB - pA;
    if (a.deadline && b.deadline) {
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    }
    if (a.deadline) return -1;
    if (b.deadline) return 1;
    return b.id - a.id;
  });

  const totalActiveItems = sortedActiveTasks.length;
  const totalPages = Math.ceil(totalActiveItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedActiveTasks = sortedActiveTasks.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="panel-card">
      <h2 className="panel-title" style={{ fontFamily: 'var(--font-title)', color: 'var(--primary-text)' }}>
        Task Pool (Bể Điều Phối Ca Trực)
      </h2>
      
      {/* Active Tasks List */}
      <div className="task-list" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {paginatedActiveTasks.length === 0 ? (
          <p className="text-sm text-[var(--secondary-text)] italic py-4 text-center m-0">
            🎉 Tuyệt vời! Hiện không có công việc nào cần xử lý.
          </p>
        ) : (
          paginatedActiveTasks.map((t) => (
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
          ))
        )}
      </div>

      {/* Pagination Controls */}
      <TaskPoolPagination
        currentPage={currentPage}
        totalPages={totalPages}
        startIndex={startIndex}
        itemsPerPage={itemsPerPage}
        totalActiveItems={totalActiveItems}
        onPageChange={setCurrentPage}
      />

      {/* Completed Tasks Accordion */}
      <CompletedTasksAccordion
        completedTasks={completedTasks}
        userRole={userRole}
        userId={userId}
        onClaim={onClaim}
        onComplete={onComplete}
        onUnassign={onUnassign}
        onDelete={onDelete}
      />
    </div>
  );
};
