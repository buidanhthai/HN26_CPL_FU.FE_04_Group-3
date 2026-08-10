import React, { useEffect, useState, useContext, useCallback } from 'react';
import { taskService } from '../services/taskService';
import type { Task } from '../types/task.types';
import { AuthContext } from '../context/AuthContext';
import { TaskPool } from './Tasks/components/TaskPool';
import { CreateTaskForm } from './Tasks/components/CreateTaskForm';
import { TaskToolbar } from './Tasks/components/TaskToolbar';
import api from '../services/api';

const Tasks: React.FC = () => {
  const { user } = useContext(AuthContext) || {};
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Filter States
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [category, setCategory] = useState('');
  const [assignedToMe, setAssignedToMe] = useState(false);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      
      // Fetch both tasks and user requests in parallel
      const [tasksRes, requestsRes] = await Promise.all([
        taskService.getTasks({
          search: search.trim() || undefined,
          status: status || undefined,
          priority: priority || undefined,
          category: (category !== 'CUSTOMER_SERVICE' && category !== 'CUSTOMER_INCIDENT') ? (category || undefined) : undefined,
          assignedToMe: assignedToMe || undefined,
          sortBy,
          sortOrder,
        }),
        api.get<any[]>('/user-requests')
      ]);

      // Map User Requests to the standard Task interface
      const mappedRequests: Task[] = (requestsRes.data || []).map(req => {
        const createdDate = new Date(req.createdAt);
        // SLA: 60 minutes from creation
        const deadlineDate = new Date(createdDate.getTime() + 60 * 60 * 1000);
        
        return {
          id: req.id + 100000, // Offset to avoid key collision
          bookingId: req.bookingId || undefined,
          roomNumber: req.roomName,
          taskCategory: req.type === 'INCIDENT' ? 'CUSTOMER_INCIDENT' : 'CUSTOMER_SERVICE',
          taskDescription: req.detail ? `${req.title}: ${req.detail}` : req.title,
          requiredStaffCount: 1,
          assignedStaffCount: req.status === 'Pending' ? 0 : 1,
          taskStatus: req.status === 'Pending' ? 'Unassigned' : (req.status === 'In_Progress' ? 'In_Progress' : 'Completed'),
          priority: req.type === 'INCIDENT' ? 'HIGH' : 'MEDIUM',
          deadline: deadlineDate.toISOString(),
          createdAt: req.createdAt,
          isCustomerRequest: true,
          customerRequestType: req.type,
          customerName: req.customerName,
          taskLogs: req.resolvedNote ? [
            {
              id: req.id,
              userFullName: 'Hệ thống/Nhân viên',
              actionDescription: `Yêu cầu đã được giải quyết. Ghi chú: ${req.resolvedNote}`,
              timestamp: req.createdAt
            }
          ] : []
        };
      });

      // Filter customer requests locally
      const filteredRequests = mappedRequests.filter(req => {
        if (status) {
          if (status === 'Unassigned' && req.taskStatus !== 'Unassigned') return false;
          if (status === 'In_Progress' && req.taskStatus !== 'In_Progress') return false;
          if (status === 'Completed' && req.taskStatus !== 'Completed') return false;
        }
        if (priority && req.priority !== priority) return false;
        if (category) {
          if (category === 'CUSTOMER_SERVICE' && req.customerRequestType !== 'SERVICE') return false;
          if (category === 'CUSTOMER_INCIDENT' && req.customerRequestType !== 'INCIDENT') return false;
          if (category !== 'CUSTOMER_SERVICE' && category !== 'CUSTOMER_INCIDENT') return false;
        }
        if (search) {
          const lower = search.toLowerCase();
          const descMatch = req.taskDescription?.toLowerCase().includes(lower);
          const roomMatch = req.roomNumber?.toLowerCase().includes(lower);
          const nameMatch = req.customerName?.toLowerCase().includes(lower);
          if (!descMatch && !roomMatch && !nameMatch) return false;
        }
        if (assignedToMe) {
          // Since user requests don't track staff allocations directly, hide under "Assigned to me"
          return false;
        }
        return true;
      });

      // If user specifically filtered by an internal task category, exclude customer requests
      const showCustomerRequests = !category || category === 'CUSTOMER_SERVICE' || category === 'CUSTOMER_INCIDENT';
      let combined = [...tasksRes, ...(showCustomerRequests ? filteredRequests : [])];

      // Perform unified sorting
      if (sortBy === 'priority') {
        const pWeight = (p: string) => p === 'URGENT' ? 4 : p === 'HIGH' ? 3 : p === 'MEDIUM' ? 2 : 1;
        combined.sort((a, b) => {
          const diff = pWeight(b.priority) - pWeight(a.priority);
          return sortOrder === 'desc' ? diff : -diff;
        });
      } else if (sortBy === 'deadline') {
        combined.sort((a, b) => {
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          const diff = new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
          return sortOrder === 'desc' ? -diff : diff;
        });
      } else {
        combined.sort((a, b) => {
          const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          return sortOrder === 'desc' ? -diff : diff;
        });
      }

      setTasks(combined);
    } catch (err: any) {
      console.error(err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [search, status, priority, category, assignedToMe, sortBy, sortOrder]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchTasks();
    }, 300);
    return () => clearTimeout(handler);
  }, [search, status, priority, category, assignedToMe, sortBy, sortOrder, fetchTasks]);

  const handleCreate = async (taskData: any) => {
    const newTask = await taskService.createTask(taskData);
    setTasks([newTask, ...tasks]);
  };

  const handleClaim = async (id: number) => {
    try {
      if (id >= 100000) {
        await api.patch(`/user-requests/${id - 100000}`, { status: 'In_Progress' });
      } else {
        await taskService.claimTask(id);
      }
      await fetchTasks();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Có lỗi xảy ra khi nhận việc.');
      await fetchTasks();
    }
  };

  const handleComplete = async (id: number, completionNote?: string, evidenceImageUrl?: string) => {
    try {
      if (id >= 100000) {
        await api.patch(`/user-requests/${id - 100000}`, { status: 'Resolved', resolvedNote: completionNote });
      } else {
        await taskService.completeTask(id, { completionNote, evidenceImageUrl });
      }
      await fetchTasks();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Có lỗi xảy ra khi hoàn thành việc.');
    }
  };

  const handleUnassign = async (id: number) => {
    try {
      if (id >= 100000) {
        await api.patch(`/user-requests/${id - 100000}`, { status: 'Pending' });
      } else {
        await taskService.unassignTask(id);
      }
      await fetchTasks();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Có lỗi xảy ra khi trả việc.');
    }
  };

  const handleDelete = async (id: number) => {
    if (id >= 100000) {
      alert('Không thể xóa yêu cầu trực tiếp từ khách hàng.');
      return;
    }
    if (!window.confirm('Xác nhận xóa nhiệm vụ này?')) return;
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="pb-10">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 className="page-title" style={{ margin: 0 }}>Điều phối Hậu cần & Nhiệm vụ</h1>
          <p className="page-desc" style={{ margin: '4px 0 0 0' }}>
            Quản lý và thực thi các công việc chuẩn bị cho phòng họp, chỗ ngồi và yêu cầu từ khách hàng.
          </p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)} 
          className="btn btn-primary text-sm font-bold flex items-center gap-1"
          style={{ padding: '10px 16px', borderRadius: '8px', cursor: 'pointer' }}
        >
          ➕ Tạo việc khẩn cấp
        </button>
      </div>

      <TaskToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
        category={category}
        setCategory={setCategory}
        assignedToMe={assignedToMe}
        setAssignedToMe={setAssignedToMe}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        onRefresh={fetchTasks}
      />

      <div style={{ width: '100%' }}>
        <TaskPool
          tasks={tasks}
          loading={loading}
          userRole={user?.role}
          userId={user?.id}
          onClaim={handleClaim}
          onComplete={handleComplete}
          onUnassign={handleUnassign}
          onDelete={handleDelete}
        />
      </div>

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" style={{ width: '100%', maxWidth: '720px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">Tạo nhiệm vụ khẩn cấp</div>
            <CreateTaskForm onCreate={handleCreate} onClose={() => setShowCreateModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
