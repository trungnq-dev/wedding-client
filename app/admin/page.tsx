"use client";

import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ tenants: 0, domains: 0, plans: 0 });

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '2rem' }}>Tổng quan hệ thống</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        {[
          { title: 'Trang Cưới (Tenants)', value: '12', color: '#3b82f6' },
          { title: 'Domains Đang Chờ', value: '3', color: '#f59e0b' },
          { title: 'Doanh Thu Tháng', value: '25.000.000đ', color: '#10b981' },
          { title: 'Users Đăng Ký', value: '45', color: '#8b5cf6' },
        ].map((stat, i) => (
          <div key={i} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
            <h3 style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase' }}>{stat.title}</h3>
            <p style={{ color: stat.color, fontSize: '2.25rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
