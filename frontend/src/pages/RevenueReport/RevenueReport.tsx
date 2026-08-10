import React, { useState, useEffect } from 'react';
import api from '../../services/api';

interface DayRevenue { date: string; revenue: number; count: number; }
interface AssetTypeRevenue { assetType: string; revenue: number; count: number; }
interface TopAsset { assetId: number; assetName: string; revenue: number; count: number; }

interface RevenueSummary {
  from: string;
  to: string;
  totalRevenue: number;
  totalBookings: number;
  byDay: DayRevenue[];
  byAssetType: AssetTypeRevenue[];
  topAssets: TopAsset[];
}

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

const today = () => new Date().toISOString().split('T')[0];
const monthAgo = () => {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return d.toISOString().split('T')[0];
};

const RevenueReport: React.FC = () => {
  const [from, setFrom] = useState(monthAgo());
  const [to, setTo] = useState(today());
  const [data, setData] = useState<RevenueSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get<RevenueSummary>('/revenue/summary', { params: { from, to } });
      setData(res.data);
    } catch {
      setError('Không thể tải dữ liệu doanh thu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const assetTypeLabel: Record<string, string> = {
    Meeting_Room: 'Phòng họp',
    Hot_Desk: 'Hot Desk',
    Private_Office: 'Văn phòng riêng',
  };

  return (
    <div style={{ padding: '0 0 40px' }}>
      <h1 className="page-title">📈 Báo cáo Doanh thu</h1>
      <p className="page-desc">Thống kê doanh thu theo thời gian và loại không gian.</p>

      {/* Filter bar */}
      <div style={{
        display: 'flex', gap: '12px', alignItems: 'flex-end', flexWrap: 'wrap',
        background: 'var(--surface-color)', border: '1px solid var(--border-color)',
        borderRadius: '12px', padding: '16px 20px', marginBottom: '24px',
        boxShadow: 'var(--shadow)'
      }}>
        {[{ label: 'Từ ngày', val: from, set: setFrom }, { label: 'Đến ngày', val: to, set: setTo }].map(f => (
          <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--secondary-text)' }}>{f.label}</label>
            <input type="date" value={f.val} onChange={e => f.set(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--background-color)', color: 'var(--primary-text)', fontSize: '0.85rem' }} />
          </div>
        ))}
        <button onClick={fetchData} className="btn btn-primary"
          style={{ padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', fontSize: '0.85rem', background: 'var(--accent-color)', color: 'white', border: 'none', cursor: 'pointer' }}>
          🔍 Xem báo cáo
        </button>
      </div>

      {error && <p style={{ color: 'red', marginBottom: '16px' }}>{error}</p>}

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
          <div className="spinner" style={{ width: '32px', height: '32px', border: '3px solid rgba(0,0,0,0.1)', borderTop: '3px solid var(--accent-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        </div>
      ) : data && (
        <>
          {/* KPI cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            {[
              { label: 'Tổng doanh thu', value: fmt(data.totalRevenue), icon: '💰' },
              { label: 'Tổng đơn hoàn thành', value: `${data.totalBookings} đơn`, icon: '📋' },
              { label: 'Doanh thu TB / đơn', value: data.totalBookings > 0 ? fmt(data.totalRevenue / data.totalBookings) : '—', icon: '📊' },
            ].map(card => (
              <div key={card.label} style={{
                background: 'var(--surface-color)', border: '1px solid var(--border-color)',
                borderRadius: '12px', padding: '20px', boxShadow: 'var(--shadow)'
              }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{card.icon}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--secondary-text)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{card.label}</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--primary-text)', marginTop: '6px' }}>{card.value}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {/* Doanh thu theo ngày */}
            <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', boxShadow: 'var(--shadow)' }}>
              <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontFamily: 'var(--font-title)' }}>📅 Doanh thu theo ngày</h3>
              {data.byDay.length === 0 ? <p style={{ color: 'var(--secondary-text)' }}>Không có dữ liệu.</p> : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                        {['Ngày', 'Doanh thu', 'Số đơn'].map(h => (
                          <th key={h} style={{ padding: '8px', textAlign: 'left', color: 'var(--secondary-text)', fontWeight: 'bold' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data.byDay.map(r => (
                        <tr key={r.date} style={{ borderBottom: '1px solid var(--border-color)' }}>
                          <td style={{ padding: '8px' }}>{r.date}</td>
                          <td style={{ padding: '8px', fontWeight: 'bold', color: 'var(--accent-color)' }}>{fmt(r.revenue)}</td>
                          <td style={{ padding: '8px' }}>{r.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Doanh thu theo loại phòng */}
            <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', boxShadow: 'var(--shadow)' }}>
              <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontFamily: 'var(--font-title)' }}>🏢 Theo loại không gian</h3>
              {data.byAssetType.length === 0 ? <p style={{ color: 'var(--secondary-text)' }}>Không có dữ liệu.</p> : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {data.byAssetType.map(r => {
                    const pct = data.totalRevenue > 0 ? (r.revenue / data.totalRevenue) * 100 : 0;
                    return (
                      <div key={r.assetType}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.85rem' }}>
                          <span style={{ fontWeight: '600' }}>{assetTypeLabel[r.assetType] || r.assetType}</span>
                          <span style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>{fmt(r.revenue)}</span>
                        </div>
                        <div style={{ height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${pct}%`, background: 'var(--accent-color)', borderRadius: '4px', transition: 'width 0.5s ease' }} />
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--secondary-text)', marginTop: '2px' }}>{r.count} đơn · {pct.toFixed(1)}%</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Top 5 phòng */}
          <div style={{ background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '20px', boxShadow: 'var(--shadow)', marginTop: '20px' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '1rem', fontFamily: 'var(--font-title)' }}>🏆 Top 5 phòng doanh thu cao nhất</h3>
            {data.topAssets.length === 0 ? <p style={{ color: 'var(--secondary-text)' }}>Không có dữ liệu.</p> : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                    {['#', 'Tên phòng', 'Doanh thu', 'Số đơn'].map(h => (
                      <th key={h} style={{ padding: '8px', textAlign: 'left', color: 'var(--secondary-text)', fontWeight: 'bold' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.topAssets.map((r, i) => (
                    <tr key={r.assetId} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '8px', fontWeight: 'bold', color: i === 0 ? '#f59e0b' : i === 1 ? '#94a3b8' : i === 2 ? '#cd7c2f' : 'var(--secondary-text)' }}>
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                      </td>
                      <td style={{ padding: '8px', fontWeight: '600' }}>{r.assetName}</td>
                      <td style={{ padding: '8px', fontWeight: 'bold', color: 'var(--accent-color)' }}>{fmt(r.revenue)}</td>
                      <td style={{ padding: '8px' }}>{r.count} đơn</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default RevenueReport;
