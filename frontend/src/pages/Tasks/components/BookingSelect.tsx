import React from 'react';

interface Booking {
  id: number;
  bookingCode: string;
  bookingStatus: string;
  customerName?: string;
}

interface BookingSelectProps {
  bookingId: number;
  groupedBookings: {
    active: Booking[];
    unpaid: Booking[];
    past: Booking[];
    inactive: Booking[];
  };
  onChange: (bookingId: number) => void;
}

export const BookingSelect: React.FC<BookingSelectProps> = ({
  bookingId,
  groupedBookings,
  onChange,
}) => {
  return (
    <div className="form-group">
      <label className="form-label" style={{ color: 'var(--primary-text)', fontWeight: 'bold' }}>
        Đơn đặt phòng (Booking)
      </label>
      <select
        value={bookingId}
        onChange={(e) => onChange(Number(e.target.value))}
        className="form-select text-xs"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          color: 'var(--primary-text)',
          backgroundColor: 'var(--background-color)',
          border: '1px solid var(--border-color)',
          padding: '10px 12px',
          borderRadius: '8px',
          fontSize: '0.85rem'
        }}
        required
      >
        <optgroup label="🟢 ĐANG HOẠT ĐỘNG / SẮP DIỄN RA" style={{ color: '#10b981', fontWeight: 'bold', backgroundColor: 'var(--surface-color)' }}>
          {groupedBookings.active.map(b => (
            <option key={b.id} value={b.id} style={{ color: 'var(--primary-text)', backgroundColor: 'var(--background-color)' }}>
              #{b.bookingCode} - Khách: {b.customerName || 'N/A'} ({b.bookingStatus})
            </option>
          ))}
        </optgroup>
        <optgroup label="⚠️ CHỜ THANH TOÁN (Cảnh báo: Dễ bị hủy)" style={{ color: '#f59e0b', fontWeight: 'bold', backgroundColor: 'var(--surface-color)' }}>
          {groupedBookings.unpaid.map(b => (
            <option key={b.id} value={b.id} style={{ color: 'var(--primary-text)', backgroundColor: 'var(--background-color)' }}>
              #{b.bookingCode} - Khách: {b.customerName || 'N/A'} (Chờ thanh toán)
            </option>
          ))}
        </optgroup>
        <optgroup label="📋 ĐÃ CHECK-OUT / HOÀN THÀNH" style={{ color: '#6b7280', fontWeight: 'bold', backgroundColor: 'var(--surface-color)' }}>
          {groupedBookings.past.map(b => (
            <option key={b.id} value={b.id} style={{ color: 'var(--primary-text)', backgroundColor: 'var(--background-color)' }}>
              #{b.bookingCode} - Khách: {b.customerName || 'N/A'} (Đã trả phòng)
            </option>
          ))}
        </optgroup>
        <optgroup label="❌ ĐÃ HỦY / VẮNG MẶT (Khóa)" style={{ color: '#ef4444', fontWeight: 'bold', backgroundColor: 'var(--surface-color)' }}>
          {groupedBookings.inactive.map(b => (
            <option key={b.id} value={b.id} disabled style={{ color: '#6b7280', backgroundColor: 'var(--background-color)' }}>
              #{b.bookingCode} - Khách: {b.customerName || 'N/A'} (Đã hủy/Vắng mặt)
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  );
};
