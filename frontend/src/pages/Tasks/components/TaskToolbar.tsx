import React from 'react';

interface TaskToolbarProps {
  search: string;
  setSearch: (val: string) => void;
  status: string;
  setStatus: (val: string) => void;
  priority: string;
  setPriority: (val: string) => void;
  category: string;
  setCategory: (val: string) => void;
  assignedToMe: boolean;
  setAssignedToMe: (val: boolean) => void;
  sortBy: string;
  setSortBy: (val: string) => void;
  sortOrder: 'asc' | 'desc';
  setSortOrder: (val: 'asc' | 'desc') => void;
  onRefresh: () => void;
}

export const TaskToolbar: React.FC<TaskToolbarProps> = ({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  category,
  setCategory,
  assignedToMe,
  setAssignedToMe,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  onRefresh,
}) => {
  return (
    <div className="panel-card mb-6" style={{ padding: '16px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        flexWrap: 'wrap'
      }}>
        {/* Left Group: Search and My Tasks Checkbox */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flex: '1 1 350px',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: '1 1 200px', position: 'relative' }}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 Tìm mã phòng, mã booking, mô tả..."
              className="form-input"
              style={{
                width: '100%',
                paddingLeft: '32px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.85rem',
            fontWeight: '600',
            color: 'var(--primary-text)',
            cursor: 'pointer',
            userSelect: 'none',
            whiteSpace: 'nowrap'
          }}>
            <input
              type="checkbox"
              checked={assignedToMe}
              onChange={(e) => setAssignedToMe(e.target.checked)}
              style={{
                cursor: 'pointer',
                width: '16px',
                height: '16px',
                accentColor: 'var(--nature-accent, #d4a373)'
              }}
            />
            <span>📋 Nhiệm vụ của tôi</span>
          </label>
        </div>

        {/* Right Group: Dropdowns, Sorting & Action buttons */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          justifyContent: 'flex-end'
        }}>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="form-select text-xs"
            style={{ width: '130px', padding: '8px 12px', height: '38px' }}
          >
            <option value="">-- Trạng thái --</option>
            <option value="Unassigned">Chưa nhận việc</option>
            <option value="In_Progress">Đang thực hiện</option>
            <option value="Completed">Đã hoàn thành</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="form-select text-xs"
            style={{ width: '130px', padding: '8px 12px', height: '38px' }}
          >
            <option value="">-- Độ ưu tiên --</option>
            <option value="URGENT">🚨 Khẩn cấp</option>
            <option value="HIGH">Cao</option>
            <option value="MEDIUM">Thường</option>
            <option value="LOW">Thấp</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-select text-xs"
            style={{ width: '160px', padding: '8px 12px', height: '38px' }}
          >
            <option value="">-- Phân loại --</option>
            <option value="LOGISTICS">LOGISTICS</option>
            <option value="CLEANING">CLEANING</option>
            <option value="TECHNICAL">TECHNICAL</option>
            <option value="F&B">F&B</option>
            <option value="FRONT DESK">FRONT DESK</option>
            <option value="CUSTOMER_SERVICE">🛎️ Yêu cầu dịch vụ</option>
            <option value="CUSTOMER_INCIDENT">⚠️ Báo sự cố khách</option>
          </select>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', borderLeft: '1px solid var(--border-color)', paddingLeft: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--secondary-text)', marginRight: '4px', whiteSpace: 'nowrap' }}>Sắp xếp:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-select text-xs"
              style={{ width: '120px', padding: '8px 12px', height: '38px' }}
            >
              <option value="createdAt">Mới nhất</option>
              <option value="deadline">Hạn chót</option>
              <option value="priority">Độ ưu tiên</option>
              <option value="roomNumber">Số phòng</option>
            </select>

            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="btn btn-secondary text-xs"
              style={{ padding: '8px 12px', minWidth: 'auto', height: '38px', boxSizing: 'border-box' }}
              title={sortOrder === 'asc' ? 'Tăng dần' : 'Giảm dần'}
            >
              {sortOrder === 'asc' ? '▲' : '▼'}
            </button>
          </div>

          <button
            onClick={onRefresh}
            className="btn btn-secondary text-xs"
            style={{ padding: '8px 16px', minWidth: 'auto', height: '38px', display: 'flex', alignItems: 'center', gap: '4px', boxSizing: 'border-box' }}
            title="Làm mới danh sách"
          >
            🔄 Làm mới
          </button>
        </div>
      </div>
    </div>
  );
};
