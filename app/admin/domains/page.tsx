"use client";

import { useState, useEffect } from 'react';
import { CheckCircle, Clock } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

type Domain = {
  id: number;
  tenantId: number;
  domain: string;
  type: 'subdomain' | 'custom';
  status: 'pending' | 'verified' | 'active';
  verifiedAt: string | null;
  createdAt: string;
  tenant: {
    slug: string;
  };
};

export default function AdminDomainsManager() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string>('');

  useEffect(() => {
    // Basic trick to get test JWT from local storage for current dev phase
    const savedToken = localStorage.getItem('wedding_admin_token');
    if (savedToken) {
      setToken(savedToken);
      fetchDomains(savedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchDomains = async (jwt: string) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/domains`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      if (!res.ok) {
        if (res.status === 401) {
          alert('Token không hợp lệ hoặc đã hết hạn!');
          localStorage.removeItem('wedding_admin_token');
          setToken('');
        }
        return;
      }

      const data = await res.json();
      setDomains(data);
    } catch (error) {
      console.error('Lỗi khi tải danh sách domains:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id: number) => {
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/api/domains/${id}/verify`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        alert('Verify domain thành công! Sẽ gọi Caddy Admin API để tạo route...');
        fetchDomains(token); // refresh
      } else {
        alert('Lỗi verify domain!');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const saveToken = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const jwt = fd.get('token') as string;
    if (jwt) {
      localStorage.setItem('wedding_admin_token', jwt);
      setToken(jwt);
      fetchDomains(jwt);
    }
  };

  if (!token) {
    return (
      <div style={{ maxWidth: '400px', margin: '100px auto', padding: '2rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#1e293b' }}>Yêu cầu đăng nhập Admin</h2>
        <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.5rem' }}>Nhập mã JWT Token của tài khoản Admin/Test để tiếp tục.</p>
        <form onSubmit={saveToken} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input 
            type="text" 
            name="token" 
            placeholder="eyJhbGciOi..." 
            style={{ width: '100%', padding: '0.75rem', border: '1px solid #cbd5e1', borderRadius: '4px' }}
            required
          />
          <button type="submit" style={{ backgroundColor: '#3b82f6', color: 'white', padding: '0.75rem', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
            Lưu Token & Tiếp Tục
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>Quản lý Domains</h1>
        <button 
          onClick={() => { localStorage.removeItem('wedding_admin_token'); setToken(''); }}
          style={{ backgroundColor: '#ef4444', color: 'white', padding: '0.5rem 1rem', borderRadius: '4px', fontSize: '0.875rem' }}
        >
          Đăng xuất (Xóa token)
        </button>
      </div>

      {loading ? (
        <p style={{ color: '#64748b' }}>Đang tải dữ liệu...</p>
      ) : (
        <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
              <tr>
                <th style={{ padding: '1rem', color: '#475569', fontWeight: 600 }}>Tên miền</th>
                <th style={{ padding: '1rem', color: '#475569', fontWeight: 600 }}>Của Tenant</th>
                <th style={{ padding: '1rem', color: '#475569', fontWeight: 600 }}>Loại</th>
                <th style={{ padding: '1rem', color: '#475569', fontWeight: 600 }}>Trạng thái</th>
                <th style={{ padding: '1rem', color: '#475569', fontWeight: 600 }}>Ngày tạo</th>
                <th style={{ padding: '1rem', color: '#475569', fontWeight: 600, textAlign: 'right' }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {domains.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Không có domain nào</td>
                </tr>
              ) : (
                domains.map((d) => (
                  <tr key={d.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem', fontWeight: 500, color: '#0f172a' }}>{d.domain}</td>
                    <td style={{ padding: '1rem', color: '#64748b' }}>{d.tenant?.slug || `ID: ${d.tenantId}`}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        padding: '0.25rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600,
                        backgroundColor: d.type === 'subdomain' ? '#eff6ff' : '#f5f3ff',
                        color: d.type === 'subdomain' ? '#3b82f6' : '#8b5cf6'
                      }}>
                        {d.type.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {d.status === 'active' || d.status === 'verified' ? (
                          <CheckCircle size={16} color="#10b981" />
                        ) : (
                          <Clock size={16} color="#f59e0b" />
                        )}
                        <span style={{ 
                          fontSize: '0.875rem', fontWeight: 500,
                          color: d.status === 'active' || d.status === 'verified' ? '#10b981' : '#f59e0b' 
                        }}>
                          {d.status === 'pending' ? 'Chờ duyệt' : 'Đã duyệt'}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.875rem' }}>
                      {new Date(d.createdAt).toLocaleDateString('vi-VN')}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      {d.status === 'pending' && (
                        <button 
                          onClick={() => handleVerify(d.id)}
                          style={{
                            backgroundColor: '#10b981', color: 'white', padding: '0.5rem 1rem', 
                            borderRadius: '4px', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', border: 'none'
                          }}
                        >
                          Duyệt Domain
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
