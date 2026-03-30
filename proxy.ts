import { NextRequest, NextResponse } from 'next/server';

const MAIN_DOMAIN = process.env.NEXT_PUBLIC_MAIN_DOMAIN || 'weddingpage.local';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function proxy(request: NextRequest) {
  const hostname = request.headers.get('host') || '';
  const { pathname } = request.nextUrl;

  // Bỏ qua static files và Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Xử lý admin subdomain
  if (hostname.startsWith('admin.')) {
    if (pathname.startsWith('/admin')) {
      return NextResponse.next();
    }
    const url = request.nextUrl.clone();
    url.pathname = `/admin${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(url);
  }

  // Bỏ qua api subdomain
  if (hostname.startsWith('api.')) {
    return NextResponse.next();
  }

  // Lấy base domain (bỏ port nếu có)
  const mainDomainHost = MAIN_DOMAIN.split(':')[0];
  const mainDomainPort = MAIN_DOMAIN.split(':')[1] || '';
  const currentHost = hostname.split(':')[0];
  const currentPort = hostname.split(':')[1] || '';

  // Nếu đang truy cập đúng main domain → hiển thị trang chủ
  if (currentHost === mainDomainHost || currentHost === `www.${mainDomainHost}`) {
    return NextResponse.next();
  }

  // Kiểm tra subdomain (ví dụ: anh-binh.weddingpage.local)
  if (currentHost.endsWith(`.${mainDomainHost}`)) {
    const slug = currentHost.replace(`.${mainDomainHost}`, '');

    // Bỏ qua www, admin, api
    if (['www', 'admin', 'api'].includes(slug)) {
      return NextResponse.next();
    }

    console.log(`[Middleware] Subdomain detected: ${slug} → rewrite to /tenant/${slug}`);
    const url = request.nextUrl.clone();
    url.pathname = `/tenant/${slug}${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(url);
  }

  // Custom domain → resolve qua API
  console.log(`[Middleware] Custom domain detected: ${currentHost} → resolving via API`);
  try {
    const res = await fetch(`${API_URL}/api/domains/resolve?domain=${currentHost}`, {
      headers: { 'Content-Type': 'application/json' },
    });

    if (res.ok) {
      const data = await res.json();
      console.log(`[Middleware] Resolved to tenant: ${data.tenantSlug}`);
      const url = request.nextUrl.clone();
      url.pathname = `/tenant/${data.tenantSlug}${pathname === '/' ? '' : pathname}`;
      return NextResponse.rewrite(url);
    }
  } catch (error) {
    console.error('[Middleware] Domain resolve error:', error);
  }

  // Fallback: redirect về trang chủ
  return NextResponse.redirect(new URL('/', request.url));
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
