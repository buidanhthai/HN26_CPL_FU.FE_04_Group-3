import React from 'react';
import Button from '../../../components/Button';
import { RoomSelect } from './RoomSelect';
import { BookingSelect } from './BookingSelect';
import { useCreateTaskForm } from '../hooks/useCreateTaskForm';
import type { CreateTaskRequest } from '../../../types/task.types';

interface CreateTaskFormProps {
  onCreate: (task: CreateTaskRequest) => Promise<void>;
  onClose?: () => void;
}

const controlStyle: React.CSSProperties = { width: '100%', boxSizing: 'border-box', color: 'var(--primary-text)', backgroundColor: 'var(--background-color)', border: '1px solid var(--border-color)', padding: '10px 12px', borderRadius: '8px', fontSize: '0.85rem' };
const labelStyle: React.CSSProperties = { color: 'var(--primary-text)', fontWeight: 'bold' };

export const CreateTaskForm: React.FC<CreateTaskFormProps> = ({ onCreate, onClose }) => {
  const {
    bindType, setBindType,
    bookingId, setBookingId,
    selectedRoomId, setSelectedRoomId,
    rooms, bookings, loadingData,
    taskCategory, setTaskCategory,
    taskDescription, setTaskDescription,
    requiredStaffCount, setRequiredStaffCount,
    priority, setPriority,
    deadline, setDeadline,
    error, submitting,
    handleSubmit
  } = useCreateTaskForm(onCreate, onClose);

  return (
    <div className={onClose ? "" : "panel-card"} style={{ height: 'fit-content', border: onClose ? 'none' : undefined, boxShadow: onClose ? 'none' : undefined, padding: onClose ? '0' : undefined }}>
      {!onClose && <h2 className="panel-title" style={{ fontFamily: 'var(--font-title)', color: 'var(--primary-text)' }}>Tạo Task thủ công</h2>}
      {error && <div className="alert-box alert-error">⚠️ {error}</div>}

      {loadingData ? (
        <p className="text-sm text-[var(--secondary-text)] py-4 text-center">Đang tải danh sách phòng & booking...</p>
      ) : (
        <form onSubmit={handleSubmit} className="form-container" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* 2-Column Grid Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            
            <div className="form-group">
              <label className="form-label" style={labelStyle}>Phân loại nhiệm vụ</label>
              <select value={taskCategory} onChange={(e) => setTaskCategory(e.target.value)} className="form-select" style={controlStyle}>
                <option value="FRONT DESK">FRONT DESK (Lễ tân)</option>
                <option value="TECHNICAL">TECHNICAL (Kỹ thuật)</option>
                <option value="F&B">F&B (Phục vụ nước/trà)</option>
                <option value="LOGISTICS">LOGISTICS (Hậu cần/Bàn ghế)</option>
                <option value="CLEANING">CLEANING (Dọn dẹp vệ sinh)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" style={labelStyle}>Độ ưu tiên</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value as any)} className="form-select" style={controlStyle}>
                <option value="URGENT">🚨 URGENT (Khẩn cấp)</option>
                <option value="HIGH">HIGH (Cao)</option>
                <option value="MEDIUM">MEDIUM (Thường)</option>
                <option value="LOW">LOW (Thấp)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" style={labelStyle}>Liên kết nhiệm vụ với</label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center gap-1 text-sm text-[var(--primary-text)] cursor-pointer" style={{ fontWeight: '500' }}>
                  <input type="radio" name="bindType" value="BOOKING" checked={bindType === 'BOOKING'} onChange={() => setBindType('BOOKING')} className="cursor-pointer" /> Đơn Booking đã có
                </label>
                <label className="flex items-center gap-1 text-sm text-[var(--primary-text)] cursor-pointer" style={{ fontWeight: '500' }}>
                  <input type="radio" name="bindType" value="ROOM" checked={bindType === 'ROOM'} onChange={() => setBindType('ROOM')} className="cursor-pointer" /> Không gian phòng
                </label>
              </div>
            </div>

            {bindType === 'BOOKING' ? (
              <BookingSelect 
                bookingId={bookingId} 
                groupedBookings={{
                  active: bookings.filter(b => b.bookingStatus === 'Confirmed' || b.bookingStatus === 'Checked_In'),
                  unpaid: bookings.filter(b => b.bookingStatus === 'Awaiting_Payment' || b.bookingStatus === 'Pending'),
                  past: bookings.filter(b => b.bookingStatus === 'Checked_Out' || b.bookingStatus === 'Awaiting_Checkout'),
                  inactive: bookings.filter(b => ['Cancelled', 'No_Show'].includes(b.bookingStatus))
                }} 
                onChange={setBookingId} 
              />
            ) : (
              <RoomSelect selectedRoomId={selectedRoomId} rooms={rooms} onChange={setSelectedRoomId} />
            )}

            <div className="form-group">
              <label className="form-label" style={labelStyle}>Hạn chót hoàn thành (Deadline)</label>
              <input type="datetime-local" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="form-input" style={controlStyle} />
            </div>

            <div className="form-group">
              <label className="form-label" style={labelStyle}>Số NV cần thiết</label>
              <input type="number" min={1} value={requiredStaffCount} onChange={(e) => setRequiredStaffCount(Number(e.target.value))} className="form-input" required style={controlStyle} />
            </div>

          </div>

          {/* Full-width detailed description */}
          <div className="form-group" style={{ marginTop: '4px' }}>
            <label className="form-label" style={labelStyle}>Mô tả chi tiết</label>
            <textarea value={taskDescription} onChange={(e) => setTaskDescription(e.target.value)} placeholder="Ví dụ: Chuẩn bị trà, set up máy chiếu..." className="form-textarea" rows={3} required style={{ ...controlStyle, resize: 'vertical' }} />
          </div>

          <div className="flex gap-2 mt-4 w-full" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            {onClose && <Button type="button" variant="secondary" className="w-1/2" onClick={onClose}>Hủy</Button>}
            <Button type="submit" className={onClose ? "w-1/2" : "w-full"} disabled={submitting}>{submitting ? 'Đang tạo...' : 'Tạo công việc'}</Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default CreateTaskForm;
