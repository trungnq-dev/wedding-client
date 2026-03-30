const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function fetchTenant(slug: string) {
  const res = await fetch(`${API_URL}/api/tenants/by-slug/${slug}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) return null;
  return res.json();
}

export async function fetchPlans() {
  const res = await fetch(`${API_URL}/api/plans`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) return [];
  return res.json();
}

export async function fetchTemplates() {
  const res = await fetch(`${API_URL}/api/templates`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) return [];
  return res.json();
}
