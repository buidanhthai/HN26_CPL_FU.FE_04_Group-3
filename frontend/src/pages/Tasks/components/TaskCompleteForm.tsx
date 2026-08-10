import React, { useState } from 'react';

interface TaskCompleteFormProps {
  taskId: number;
  onConfirm: (taskId: number, completionNote?: string, evidenceImageUrl?: string) => void;
  onCancel: () => void;
}

export const TaskCompleteForm: React.FC<TaskCompleteFormProps> = ({
  taskId,
  onConfirm,
  onCancel,
}) => {
  const [evidenceNote, setEvidenceNote] = useState('');
  const [evidenceImg, setEvidenceImg] = useState('');

  return (
    <div className="flex flex-col gap-2 mt-2 w-full max-w-[250px] bg-[var(--background-color)] p-3 rounded border border-[var(--border-color)] text-left shadow-sm">
      <label className="text-[10px] text-[var(--secondary-text)] font-semibold">Ghi chú nghiệm thu:</label>
      <input 
        type="text" 
        placeholder="Ví dụ: Đã dọn dẹp sạch sẽ..." 
        className="form-input text-xs" 
        style={{ padding: '6px 8px', width: '100%', boxSizing: 'border-box' }}
        value={evidenceNote}
        onChange={(e) => setEvidenceNote(e.target.value)}
      />
      <label className="text-[10px] text-[var(--secondary-text)] font-semibold mt-1">Ảnh nghiệm thu (URL):</label>
      <input 
        type="text" 
        placeholder="Đường dẫn ảnh..." 
        className="form-input text-xs" 
        style={{ padding: '6px 8px', width: '100%', boxSizing: 'border-box' }}
        value={evidenceImg}
        onChange={(e) => setEvidenceImg(e.target.value)}
      />
      <div className="flex gap-2 justify-end mt-2">
        <button 
          onClick={onCancel} 
          className="text-xs text-[var(--secondary-text)] hover:text-[var(--primary-text)] cursor-pointer"
          style={{ background: 'none', border: 'none' }}
        >
          Hủy
        </button>
        <button 
          onClick={() => onConfirm(taskId, evidenceNote, evidenceImg)} 
          className="btn btn-primary text-[10px] cursor-pointer"
          style={{ padding: '4px 8px', minWidth: 'auto' }}
        >
          Xác nhận
        </button>
      </div>
    </div>
  );
};
