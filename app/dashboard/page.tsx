"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Edit3, Settings } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function DashboardPage() {
  const [tenants, setTenants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyTenants = async () => {
      try {
        const token = localStorage.getItem('wedding_token');
        const res = await fetch(`${API_URL}/api/tenants/my`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setTenants(data);
        }
      } catch (error) {
        console.error('Error fetching tenants:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyTenants();
  }, []);

  if (loading) return <div>Đang tải thông tin...</div>;

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '2rem' }}>Tổng quan thiệp cưới</h1>

      {tenants.length === 0 ? (
        <div style={{ backgroundColor: 'white', padding: '3rem', borderRadius: '1rem', textAlign: 'center', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: '#475569', marginBottom: '1rem' }}>Bạn chưa tạo thiệp cưới nào</h2>
          <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Hãy bắt đầu bằng cách khởi tạo thông tin cho lễ cưới của bạn.</p>
          <Link 
            href="/dashboard/my-wedding" 
            style={{ backgroundColor: '#e91e63', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600, textDecoration: 'none' }}
          >
            Tạo thiệp ngay
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
          {tenants.map(tenant => {
            const domainUrl = `http://${tenant.slug}.weddingpage.local:3000`; // Dev mode only

            return (
              <div key={tenant.id} style={{ backgroundColor: 'white', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                <div style={{ 
                  height: '150px', 
                  backgroundColor: tenant.styleOverrides?.primaryColor || '#e91e63',
                  padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center'
                }}>
                  <p style={{ color: 'white', opacity: 0.8, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>Template: {tenant.templateSlug}</p>
                  <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
                    {tenant.config?.groomName || 'Chú rể'} & {tenant.config?.brideName || 'Cô dâu'}
                  </h2>
                </div>
                
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Trạng thái</p>
                      <p style={{ fontWeight: 600, color: tenant.isActive ? '#10b981' : '#f59e0b', marginTop: '0.25rem' }}>
                        {tenant.isActive ? 'Đang hoạt động' : 'Tạm dừng'}
                      </p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Tên miền</p>
                      <a href={domainUrl} target="_blank" rel="noreferrer" style={{ fontWeight: 600, color: '#3b82f6', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none' }}>
                        {tenant.slug}.weddingpage.vn
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
                    <Link href="/dashboard/my-wedding" style={{ flex: 1, textAlign: 'center', padding: '0.75rem', backgroundColor: '#f1f5f9', color: '#475569', borderRadius: '0.5rem', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                      <Edit3 size={18} /> Chỉnh sửa
                    </Link>
                    <Link href="/dashboard/settings" style={{ flex: 1, textAlign: 'center', padding: '0.75rem', backgroundColor: '#f1f5f9', color: '#475569', borderRadius: '0.5rem', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                      <Settings size={18} /> Cấu hình
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
