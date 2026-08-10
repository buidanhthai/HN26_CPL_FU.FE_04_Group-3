import React from 'react';

interface User {
  fullName: string;
  role: string;
}

interface SidebarUserBlockProps {
  user: User;
  logout: () => void;
}

export const SidebarUserBlock: React.FC<SidebarUserBlockProps> = ({ user, logout }) => {
  return (
    <div style={{
      padding: '16px 24px',
      borderTop: '1px solid var(--border-color)',
      backgroundColor: 'rgba(212, 163, 115, 0.05)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent-color)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '0.85rem'
        }}>
          {user.fullName.substring(0, 2).toUpperCase()}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--primary-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user.fullName}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--secondary-text)' }}>
            {user.role}
          </span>
        </div>
      </div>
      <button
        onClick={logout}
        className="btn btn-danger hover-lift"
        style={{ 
          width: '100%',
          padding: '8px 14px', 
          fontSize: '0.8rem', 
          borderRadius: '8px', 
          backgroundColor: '#e07a5f',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          fontWeight: '600',
          textAlign: 'center'
        }}
      >
        Đăng xuất
      </button>
    </div>
  );
};
