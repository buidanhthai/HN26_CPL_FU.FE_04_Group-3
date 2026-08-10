import { useState, useEffect } from 'react';
import api from '../../../services/api';
import type { CreateTaskRequest } from '../../../types/task.types';
import type { Booking } from '../../../types/booking.types';

interface Room { id: number; assetName: string; locationName: string; }

export const useCreateTaskForm = (
  onCreate: (task: CreateTaskRequest) => Promise<void>,
  onClose?: () => void
) => {
  const [bindType, setBindType] = useState<'BOOKING' | 'ROOM'>('BOOKING');
  const [bookingId, setBookingId] = useState<number>(1);
  const [selectedRoomId, setSelectedRoomId] = useState<number | ''>('');
  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [taskCategory, setTaskCategory] = useState('LOGISTICS');
  const [taskDescription, setTaskDescription] = useState('');
  const [requiredStaffCount, setRequiredStaffCount] = useState(1);
  const [priority, setPriority] = useState<'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW'>('MEDIUM');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoadingData(true);
    Promise.all([api.get<Room[]>('/space-assets'), api.get<Booking[]>('/bookings')])
      .then(([roomsRes, bookingsRes]) => {
        setRooms(roomsRes.data || []);
        setBookings(bookingsRes.data || []);
        const activeFirst = bookingsRes.data?.find(b => b.bookingStatus === 'Confirmed' || b.bookingStatus === 'Checked_In');
        if (activeFirst) setBookingId(activeFirst.id);
        else if (bookingsRes.data?.length > 0) setBookingId(bookingsRes.data[0].id);
        if (roomsRes.data?.length > 0) setSelectedRoomId(roomsRes.data[0].id);
      })
      .catch(err => console.error('Error fetching data:', err))
      .finally(() => setLoadingData(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskDescription.trim()) return setError('Mô tả công việc là bắt buộc.');
    if (bindType === 'ROOM' && !selectedRoomId) return setError('Vui lòng chọn phòng để liên kết.');
    if (bindType === 'BOOKING' && !bookingId) return setError('Vui lòng chọn đơn đặt phòng.');
    if (bindType === 'BOOKING') {
      const selectedB = bookings.find(b => b.id === bookingId);
      if (selectedB && ['Cancelled', 'No_Show'].includes(selectedB.bookingStatus)) {
        return setError('Không thể gán nhiệm vụ cho đơn đã Hủy hoặc khách Vắng mặt.');
      }
    }
    setError(''); setSubmitting(true);
    const selectedB = bindType === 'BOOKING' ? bookings.find(b => b.id === bookingId) : null;
    try {
      await onCreate({
        bookingId: bindType === 'BOOKING' ? bookingId : undefined,
        spaceAssetId: bindType === 'ROOM' ? (selectedRoomId as number) : (selectedB ? selectedB.assetId : undefined),
        taskCategory, taskDescription: taskDescription.trim(), requiredStaffCount, priority,
        deadline: deadline ? new Date(deadline).toISOString() : undefined,
      });
      setTaskDescription(''); setDeadline(''); onClose?.();
    } catch (err) {
      console.error(err); setError('Lỗi khi tạo công việc.');
    } finally { setSubmitting(false); }
  };

  return {
    bindType, setBindType,
    bookingId, setBookingId,
    selectedRoomId, setSelectedRoomId,
    rooms, bookings, loadingData,
    taskCategory, setTaskCategory,
    taskDescription, setTaskDescription,
    requiredStaffCount, setRequiredStaffCount,
    priority, setPriority,
    deadline, setDeadline,
    error, setError,
    submitting,
    handleSubmit
  };
};
