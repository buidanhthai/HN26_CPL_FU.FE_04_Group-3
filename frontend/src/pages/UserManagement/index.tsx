import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { userService, type UserManagementDto } from '../../services/userService';
import { UserSearchFilter } from './components/UserSearchFilter';
import { UserTable } from './components/UserTable';

const UserManagement: React.FC = () => {
  const auth = useContext(AuthContext);
  const currentUser = auth?.user;

  const [users, setUsers] = useState<UserManagementDto[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [updatingUserId, setUpdatingUserId] = useState<number | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const roleParam = roleFilter === 'all' ? undefined : roleFilter;
      const data = await userService.getUsers({
        search: search.trim() || undefined,
        role: roleParam
      });
      setUsers(data);
    } catch (err: any) {
      console.error('Error fetching users:', err);
      setError('Lỗi khi tải danh sách người dùng. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch users when filter/search changes
  useEffect(() => {
    const handler = setTimeout(() => {
      fetchUsers();
    }, 300); // 300ms debounce for search input

    return () => clearTimeout(handler);
  }, [search, roleFilter]);

  const handleRoleChange = async (userId: number, newRole: 'ADMIN' | 'STAFF' | 'USER') => {
    setUpdatingUserId(userId);
    setError(null);
    setSuccessMessage(null);
    try {
      const response = await userService.updateUserRole(userId, newRole);
      setSuccessMessage(response.message || 'Cập nhật vai trò thành công!');
      
      // Update local state instead of refetching
      setUsers((prevUsers) =>
        prevUsers.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );

      // Auto-clear success message
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      console.error('Error updating user role:', err);
      setError(err?.response?.data?.message || 'Lỗi khi cập nhật vai trò người dùng.');
    } finally {
      setUpdatingUserId(null);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-title)', color: 'var(--primary-text)' }}>
            Quản lý Người dùng
          </h1>
          <p style={{ color: 'var(--secondary-text)', fontSize: '0.9rem', marginTop: '4px' }}>
            Tra cứu thông tin tài khoản và điều chỉnh quyền hạn truy cập hệ thống.
          </p>
        </div>
      </div>

      {successMessage && (
        <div className="alert-box alert-success" style={{ marginBottom: '20px', padding: '12px 16px', borderRadius: '8px', backgroundColor: 'rgba(107,191,126,0.12)', border: '1px solid #6bbf7e', color: '#6bbf7e' }}>
          ✅ {successMessage}
        </div>
      )}

      {error && (
        <div className="alert-box alert-error" style={{ marginBottom: '20px', padding: '12px 16px', borderRadius: '8px', backgroundColor: 'rgba(224,122,95,0.12)', border: '1px solid #e07a5f', color: '#e07a5f' }}>
          ⚠️ {error}
        </div>
      )}

      <UserSearchFilter
        search={search}
        onSearchChange={setSearch}
        roleFilter={roleFilter}
        onRoleFilterChange={setRoleFilter}
      />

      <div className="panel-card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading && users.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--secondary-text)' }}>
            Đang tải dữ liệu người dùng...
          </div>
        ) : users.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--secondary-text)' }}>
            Không tìm thấy người dùng phù hợp.
          </div>
        ) : (
          <UserTable
            users={users}
            onRoleChange={handleRoleChange}
            updatingUserId={updatingUserId}
            currentUser={currentUser}
          />
        )}
      </div>
    </div>
  );
};

export default UserManagement;
