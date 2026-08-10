import React from 'react';

interface UserSearchFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  roleFilter: string;
  onRoleFilterChange: (value: string) => void;
}

export const UserSearchFilter: React.FC<UserSearchFilterProps> = ({
  search,
  onSearchChange,
  roleFilter,
  onRoleFilterChange
}) => {
  return (
    <div 
      className="panel-card mb-6" 
      style={{ 
        padding: '20px', 
        display: 'flex', 
        gap: '16px', 
        alignItems: 'center', 
        flexWrap: 'wrap',
        marginBottom: '24px'
      }}
    >
      <div className="form-group" style={{ flex: 1, minWidth: '250px', marginBottom: 0 }}>
        <label className="form-label" style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
          🔍 Tìm kiếm người dùng
        </label>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Nhập tên, email hoặc số điện thoại..."
          className="form-select"
          style={{ width: '100%', boxSizing: 'border-box', height: '42px', padding: '8px 12px' }}
        />
      </div>

      <div className="form-group" style={{ width: '200px', marginBottom: 0 }}>
        <label className="form-label" style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
          👥 Lọc theo vai trò
        </label>
        <select
          value={roleFilter}
          onChange={(e) => onRoleFilterChange(e.target.value)}
          className="form-select"
          style={{ width: '100%', boxSizing: 'border-box', height: '42px' }}
        >
          <option value="all">Tất cả vai trò</option>
          <option value="ADMIN">ADMIN (Quản trị)</option>
          <option value="STAFF">STAFF (Nhân viên)</option>
          <option value="USER">USER (Khách hàng)</option>
        </select>
      </div>
    </div>
  );
};
