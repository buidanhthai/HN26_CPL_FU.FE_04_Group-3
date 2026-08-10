import React from 'react';

interface Room {
  id: number;
  assetName: string;
  locationName: string;
}

interface RoomSelectProps {
  selectedRoomId: number | '';
  rooms: Room[];
  onChange: (roomId: number) => void;
}

export const RoomSelect: React.FC<RoomSelectProps> = ({
  selectedRoomId,
  rooms,
  onChange,
}) => {
  return (
    <div className="form-group">
      <label className="form-label" style={{ color: 'var(--primary-text)', fontWeight: 'bold' }}>
        Chọn không gian / Phòng
      </label>
      <select
        value={selectedRoomId}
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
        {rooms.map(r => (
          <option key={r.id} value={r.id} style={{ color: 'var(--primary-text)', backgroundColor: 'var(--background-color)' }}>
            📍 {r.locationName} - {r.assetName}
          </option>
        ))}
      </select>
      {selectedRoomId && (
        <div style={{ fontSize: '0.75rem', marginTop: '6px', padding: '6px 8px', borderRadius: '4px', backgroundColor: 'rgba(0,0,0,0.2)', color: 'var(--secondary-text)' }}>
          ℹ️ Nhiệm vụ này sẽ phục vụ trực tiếp cho phòng mà không liên kết với đơn đặt phòng nào.
        </div>
      )}
    </div>
  );
};
