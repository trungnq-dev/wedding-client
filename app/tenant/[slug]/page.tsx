import { notFound } from 'next/navigation';
import { fetchTenant } from '../../../lib/api';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tenant = await fetchTenant(slug);

  if (!tenant) {
    return { title: 'Không tìm thấy' };
  }

  const groomName = tenant.config?.groomName || '';
  const brideName = tenant.config?.brideName || '';

  return {
    title: `${groomName} & ${brideName} - Thiệp Cưới`,
    description: `Thiệp cưới của ${groomName} và ${brideName}. ${tenant.config?.message || ''}`,
  };
}

export default async function TenantPage({ params }: Props) {
  const { slug } = await params;
  const tenant = await fetchTenant(slug);

  if (!tenant) {
    notFound();
  }

  const config = tenant.config || {};
  const style = tenant.styleOverrides || {};
  const primaryColor = style.primaryColor || '#e91e63';
  const secondaryColor = style.secondaryColor || '#f8bbd0';

  return (
    <div
      style={{
        minHeight: '100vh',
        fontFamily: style.fontFamily || "'Playfair Display', serif",
        color: '#333',
      }}
    >
      {/* Hero Section */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, ${primaryColor}22, ${secondaryColor}44)`,
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <p style={{ fontSize: '1.2rem', color: primaryColor, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
          We&apos;re Getting Married
        </p>
        <h1 style={{ fontSize: '3.5rem', margin: '1rem 0', fontWeight: 300, lineHeight: 1.2 }}>
          {config.groomName || 'Chú Rể'}
          <span style={{ display: 'block', fontSize: '1.5rem', color: primaryColor, margin: '0.5rem 0' }}>&amp;</span>
          {config.brideName || 'Cô Dâu'}
        </h1>
        {config.weddingDate && (
          <p style={{ fontSize: '1.3rem', color: '#666', marginTop: '1rem' }}>
            📅 {new Date(config.weddingDate).toLocaleDateString('vi-VN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        )}
        {config.venue && (
          <p style={{ fontSize: '1.1rem', color: '#888', marginTop: '0.5rem' }}>
            📍 {config.venue}
          </p>
        )}
      </section>

      {/* Story Section */}
      {config.story && (
        <section style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', color: primaryColor, marginBottom: '2rem' }}>Câu Chuyện Tình Yêu</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#555' }}>{config.story}</p>
        </section>
      )}

      {/* Message Section */}
      {config.message && (
        <section
          style={{
            padding: '4rem 2rem',
            background: `linear-gradient(135deg, ${primaryColor}11, ${secondaryColor}22)`,
            textAlign: 'center',
          }}
        >
          <h2 style={{ fontSize: '2rem', color: primaryColor, marginBottom: '2rem' }}>Lời Nhắn</h2>
          <p style={{ fontSize: '1.2rem', fontStyle: 'italic', color: '#555', maxWidth: '600px', margin: '0 auto' }}>
            &ldquo;{config.message}&rdquo;
          </p>
        </section>
      )}

      {/* Venue Section */}
      {config.venueAddress && (
        <section style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', color: primaryColor, marginBottom: '2rem' }}>Địa Điểm</h2>
          <p style={{ fontSize: '1.1rem', color: '#555' }}>{config.venue}</p>
          <p style={{ fontSize: '1rem', color: '#888', marginTop: '0.5rem' }}>{config.venueAddress}</p>
        </section>
      )}

      {/* Footer */}
      <footer
        style={{
          padding: '2rem',
          textAlign: 'center',
          background: primaryColor,
          color: 'white',
          fontSize: '0.9rem',
        }}
      >
        <p>
          {config.groomName || 'Chú Rể'} ❤️ {config.brideName || 'Cô Dâu'}
        </p>
        <p style={{ marginTop: '0.5rem', opacity: 0.7 }}>
          Powered by WeddingPage
        </p>
      </footer>
    </div>
  );
}