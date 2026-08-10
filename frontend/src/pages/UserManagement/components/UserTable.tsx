import React from 'react';
import type { UserManagementDto } from '../../../services/userService';

interface UserTableProps {
  users: UserManagementDto[];
  onRoleChange: (id: number, newRole: 'ADMIN' | 'STAFF' | 'USER') => Promise<void>;
  updatingUserId: number | null;
  currentUser: any;
}

export const UserTable: React.FC<UserTableProps> = ({
  users,
  onRoleChange,
  updatingUserId,
  currentUser
}) => {
  const isAdmin = currentUser?.role === 'ADMIN';

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'badge-cancelled'; // Red/Orange badge for admin
      case 'STAFF':
        return 'badge-inprogress'; // Gold/Yellow badge for staff
      default:
        return 'badge-completed'; // Green badge for user
    }
  };

  return (
    <div className="table-container">
      <table className="theme-table">
        <thead>
          <tr className="theme-tr-head">
            <th className="theme-th">Họ và tên</th>
            <th className="theme-th">Email / Tài khoản</th>
            <th className="theme-th">Số điện thoại</th>
            <th className="theme-th">Ngày đăng ký</th>
            <th className="theme-th">Vai trò</th>
            {isAdmin && <th className="theme-th" style={{ textAlign: 'right' }}>Thiết lập quyền</th>}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const isSelf = currentUser?.id === user.id;
            const isUpdating = updatingUserId === user.id;

            return (
              <tr key={user.id} className="theme-tr-body" style={{ opacity: isSelf ? 0.9 : 1 }}>
                <td className="theme-td" style={{ fontWeight: '600', color: 'var(--primary-text)' }}>
                  {user.fullName} {isSelf && <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: 'normal' }}>(Bạn)</span>}
                </td>
                <td className="theme-td">{user.email}</td>
                <td className="theme-td">{user.phoneNumber || <span style={{ color: 'var(--secondary-text)', fontStyle: 'italic', fontSize: '0.85rem' }}>Chưa cập nhật</span>}</td>
                <td className="theme-td">{new Date(user.createdAt).toLocaleDateString('vi-VN')}</td>
                <td className="theme-td">
                  <span className={`badge ${getRoleBadgeClass(user.role)}`}>
                    {user.role}
                  </span>
                </td>
                {isAdmin && (
                  <td className="theme-td" style={{ textAlign: 'right' }}>
                    {isSelf ? (
                      <span style={{ fontSize: '0.8rem', color: 'var(--secondary-text)', fontStyle: 'italic' }}>
                        Không thể tự đổi quyền
                      </span>
                    ) : (
                      <select
                        value={user.role}
                        onChange={(e) => onRoleChange(user.id, e.target.value as any)}
                        disabled={isUpdating}
                        className="form-select"
                        style={{
                          padding: '4px 8px',
                          fontSize: '0.85rem',
                          borderRadius: '4px',
                          border: '1px solid var(--border-color)',
                          backgroundColor: 'var(--background-color)',
                          color: 'var(--primary-text)',
                          cursor: isUpdating ? 'not-allowed' : 'pointer'
                        }}
                      >
                        <option value="USER">USER</option>
                        <option value="STAFF">STAFF</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
