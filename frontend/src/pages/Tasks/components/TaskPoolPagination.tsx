import React from 'react';

interface TaskPoolPaginationProps {
  currentPage: number;
  totalPages: number;
  startIndex: number;
  itemsPerPage: number;
  totalActiveItems: number;
  onPageChange: (page: number) => void;
}

export const TaskPoolPagination: React.FC<TaskPoolPaginationProps> = ({
  currentPage,
  totalPages,
  startIndex,
  itemsPerPage,
  totalActiveItems,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '20px',
      borderTop: '1px solid var(--border-color)',
      paddingTop: '16px',
      fontSize: '0.8rem',
      color: 'var(--secondary-text)',
      flexWrap: 'wrap',
      gap: '12px'
    }}>
      <div>
        Hiển thị <strong>{startIndex + 1} - {Math.min(startIndex + itemsPerPage, totalActiveItems)}</strong> trong số <strong>{totalActiveItems}</strong> nhiệm vụ hoạt động
      </div>
      
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        <button
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="btn btn-secondary"
          style={{
            padding: '4px 10px',
            minWidth: 'auto',
            height: 'auto',
            opacity: currentPage === 1 ? 0.5 : 1,
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
          }}
        >
          « Trước
        </button>
        
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`btn ${currentPage === page ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              padding: '4px 10px',
              minWidth: 'auto',
              height: 'auto',
              fontWeight: currentPage === page ? 'bold' : 'normal',
              cursor: 'pointer'
            }}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="btn btn-secondary"
          style={{
            padding: '4px 10px',
            minWidth: 'auto',
            height: 'auto',
            opacity: currentPage === totalPages ? 0.5 : 1,
            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
          }}
        >
          Sau »
        </button>
      </div>
    </div>
  );
};
