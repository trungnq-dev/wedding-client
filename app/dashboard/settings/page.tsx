"use client";

import { useEffect, useState } from 'react';
import { Globe, Plus, Link as LinkIcon, AlertCircle } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

type Domain = {
  id: number;
  domain: string;
  type: string;
  status: string;
};

export default function CustomerSettingsPage() {
  const [tenantId, setTenantId] = useState<number | null>(null);
  const [domains, setDomains] = useState<Domain[]>([]);
  const [newDomain, setNewDomain] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTenantData = async () => {
      try {
        const token = localStorage.getItem('wedding_token');
        const res = await fetch(`${API_URL}/api/tenants/my`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (res.ok) {
          const tenants = await res.json();
          if (tenants.length > 0) {
            const current = tenants[0];
            setTenantId(current.id);
            fetchDomains(current.id, token!);
          } else {
            setLoading(false);
          }
        }
      } catch (error) {
        console.error('Lỗi khi lấy dữ liệu trang cưới:', error);
        setLoading(false);
      }
    };
    
    fetchTenantData();
  }, []);

  const fetchDomains = async (tId: number, token: string) => {
    try {
      const res = await fetch(`${API_URL}/api/domains/tenant/${tId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setDomains(await res.json());
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomain || !tenantId) return;
    
    setError('');
    setAdding(true);
    const token = localStorage.getItem('wedding_token');
    
    try {
      const res = await fetch(`${API_URL}/api/domains/${tenantId}`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ domain: newDomain.trim().toLowerCase(), type: 'custom' })
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Lỗi thêm tên miền');

      setNewDomain('');
      fetchDomains(tenantId, token!); // Refresh list
    } catch (err: any) {
      setError(err.message);
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div>Đang tải tài khoản...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '2rem' }}>Cài đặt & Tên miền</h1>

      {!tenantId ? (
        <div style={{ padding: '2rem', backgroundColor: '#fffbeb', color: '#b45309', borderRadius: '0.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <AlertCircle size={24} />
          <p>Bạn cần tạo thiệp cưới trước trong mục <strong>Thông Tin Cưới</strong> mới có thể quản lý tên miền.</p>
        </div>
      ) : (
        <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
            <Globe color="#db2777" size={24} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f172a' }}>Tên miền riêng (Custom Domain)</h2>
          </div>
          
          <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '0.95rem', lineHeight: 1.5 }}>
            Kết nối tên miền riêng của bạn (vd: <strong>cuoianh.com</strong>, <strong>lecuoicuaminh.vn</strong>) để thay thế cho subdomain mặc định. Hệ thống tự động cấp SSL miễn phí sau khi tên miền được duyệt. <br/>
            <em>* Bạn cần trỏ DNS Record A của tên miền về địa chỉ IP hệ thống trước.</em>
          </p>

          <form onSubmit={handleAddDomain} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ flex: 1 }}>
              <input 
                type="text" 
                placeholder="nhap-ten-mien-cua-ban.com" 
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={adding}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#3b82f6', color: 'white', 
                padding: '0 1.5rem', border: 'none', borderRadius: '0.5rem', fontWeight: 600, cursor: adding ? 'default' : 'pointer', opacity: adding ? 0.7 : 1
              }}
            >
              <Plus size={18} />
              {adding ? 'Đang thêm...' : 'Kết nối mạng'}
            </button>
          </form>

          {error && <p style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</p>}

          <h3 style={{ fontWeight: 600, color: '#334155', marginBottom: '1rem' }}>Danh sách tên miền của bạn</h3>
          
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '0.5rem', overflow: 'hidden' }}>
            {domains.length === 0 ? (
              <p style={{ padding: '1.5rem', textAlign: 'center', color: '#94a3b8' }}>Chưa có tên miền nào.</p>
            ) : (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {domains.map((d, idx) => (
                  <li key={d.id} style={{ 
                    padding: '1rem 1.5rem', borderBottom: idx < domains.length - 1 ? '1px solid #e2e8f0' : 'none',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <LinkIcon size={16} color="#64748b" />
                      <span style={{ fontWeight: 500, color: '#0f172a' }}>{d.domain}</span>
                      <span style={{ 
                        fontSize: '0.7rem', fontWeight: 'bold', padding: '0.15rem 0.5rem', borderRadius: '999px',
                        backgroundColor: d.type === 'subdomain' ? '#e0f2fe' : '#f3e8ff',
                        color: d.type === 'subdomain' ? '#0369a1' : '#7e22ce'
                      }}>
                        {d.type.toUpperCase()}
                      </span>
                    </div>
                    <span style={{ 
                      fontSize: '0.8rem', fontWeight: 600, padding: '0.25rem 0.75rem', borderRadius: '0.25rem',
                      backgroundColor: d.status === 'active' || d.status === 'verified' ? '#dcfce7' : '#fef3c7',
                      color: d.status === 'active' || d.status === 'verified' ? '#166534' : '#b45309'
                    }}>
                      {d.status === 'pending' ? 'Đang chờ duyệt' : 'Đã xác thực'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
