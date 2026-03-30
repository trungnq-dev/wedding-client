"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Settings, User, Heart, Image as ImageIcon, Music, Home, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('wedding_token');
    const userData = localStorage.getItem('wedding_user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    try {
      setUser(JSON.parse(userData));
    } catch {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('wedding_token');
    localStorage.removeItem('wedding_user');
    router.push('/login');
  };

  const navItems = [
    { label: 'Tổng Quan', href: '/dashboard', icon: Home },
    { label: 'Thông Tin Cưới', href: '/dashboard/my-wedding', icon: Heart },
    { label: 'Album Ảnh', href: '/dashboard/gallery', icon: ImageIcon }, // Vô hiệu hoá sau nhưng cứ để sẵn
    { label: 'Nhạc Nền', href: '/dashboard/music', icon: Music }, // Vô hiệu hoá sau nhưng cứ để sẵn
    { label: 'Tài Khoản', href: '/dashboard/settings', icon: User },
  ];

  if (!user) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Đang tải...</div>;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: '#f1f5f9', fontFamily: 'sans-serif' }}>
      {/* Sidebar */}
      <aside style={{ width: '280px', backgroundColor: 'white', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid #f1f5f9' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e91e63', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Heart size={24} fill="#e91e63" />
            WeddingPage
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>Trang quản lý khách hàng</p>
        </div>
        
        <div style={{ padding: '1.5rem', flex: 1 }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem',
                    borderRadius: '0.5rem', fontSize: '0.95rem', fontWeight: 500,
                    backgroundColor: isActive ? '#fdf2f8' : 'transparent',
                    color: isActive ? '#db2777' : '#475569',
                    textDecoration: 'none',
                    transition: 'all 0.2s'
                  }}
                >
                  <Icon size={20} color={isActive ? '#db2777' : '#94a3b8'} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div style={{ padding: '1.5rem', borderTop: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#475569' }}>
              {user.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1e293b' }}>{user.fullName}</p>
              <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{user.email}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.75rem', 
              color: '#ef4444', backgroundColor: '#fef2f2', border: 'none', borderRadius: '0.5rem',
              fontWeight: 500, fontSize: '0.9rem', cursor: 'pointer', transition: 'background-color 0.2s'
            }}
          >
            <LogOut size={18} />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  );
}
