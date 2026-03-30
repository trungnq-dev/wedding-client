"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, AlertCircle, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// === Types ===

type TenantConfig = {
  showIntroMessage?: boolean;
  introMessage?: string;
  weddingPartyDate?: string;
  receptionTime?: string;
  partyTime?: string;
  showCountdown?: boolean;
  venueAddress?: string;
  showMap?: boolean;
  showThankYou?: boolean;
  thankYouMessage?: string;
};

type StyleOverrides = {
  primaryColor: string;
  fontFamily: string;
};

type Ceremony = {
  id?: number;
  title: string;
  time: string;
  date: string;
  sortOrder: number;
};

type FamilyInfo = {
  parentTitle: string;
  fatherName: string;
  motherName: string;
  address: string;
};

type BankAccountInfo = {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
};

// === Styles ===

const cardStyle: React.CSSProperties = {
  backgroundColor: 'white',
  padding: '2rem',
  borderRadius: '1rem',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1.25rem',
  fontWeight: 600,
  color: '#0f172a',
  borderBottom: '1px solid #e2e8f0',
  paddingBottom: '1rem',
  marginBottom: '1.5rem',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: '0.5rem',
  fontWeight: 500,
  color: '#475569',
  fontSize: '0.9rem',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  border: '1px solid #cbd5e1',
  borderRadius: '0.5rem',
  outline: 'none',
  fontSize: '0.95rem',
  transition: 'border-color 0.2s',
};

const gridTwoCol: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '1.5rem',
};

const subSectionStyle: React.CSSProperties = {
  padding: '1.5rem',
  backgroundColor: '#f8fafc',
  borderRadius: '0.75rem',
  border: '1px solid #e2e8f0',
};

const subSectionTitleStyle: React.CSSProperties = {
  fontSize: '1rem',
  fontWeight: 600,
  color: '#334155',
  marginBottom: '1rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
};

const toggleContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0.75rem 1rem',
  backgroundColor: '#f8fafc',
  borderRadius: '0.5rem',
  border: '1px solid #e2e8f0',
};

// === Components ===

function ToggleSwitch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div style={toggleContainerStyle}>
      <span style={{ fontWeight: 500, color: '#475569', fontSize: '0.9rem' }}>{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        style={{
          width: '48px', height: '26px', borderRadius: '13px', border: 'none', cursor: 'pointer',
          backgroundColor: checked ? '#db2777' : '#cbd5e1', position: 'relative', transition: 'background-color 0.3s',
        }}
      >
        <span style={{
          position: 'absolute', top: '3px', left: checked ? '25px' : '3px',
          width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'white',
          transition: 'left 0.3s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }} />
      </button>
    </div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );
}

// === Main Page ===

export default function MyWeddingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tenantId, setTenantId] = useState<number | null>(null);
  const [slug, setSlug] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    basic: true, family: true, intro: true, ceremony: true,
    party: true, bank: true, thanks: true, style: true,
  });

  // Core fields
  const [groomName, setGroomName] = useState('');
  const [brideName, setBrideName] = useState('');
  const [groomTitle, setGroomTitle] = useState('');
  const [brideTitle, setBrideTitle] = useState('');
  const [showTitles, setShowTitles] = useState(false);
  const [groomAvatar, setGroomAvatar] = useState('');
  const [brideAvatar, setBrideAvatar] = useState('');

  // Config
  const [config, setConfig] = useState<TenantConfig>({});

  // Style
  const [styleOverrides, setStyleOverrides] = useState<StyleOverrides>({
    primaryColor: '#e91e63', fontFamily: 'sans-serif'
  });

  // Sub-resources
  const [ceremonies, setCeremonies] = useState<Ceremony[]>([]);
  const [groomFamily, setGroomFamily] = useState<FamilyInfo>({ parentTitle: '', fatherName: '', motherName: '', address: '' });
  const [brideFamily, setBrideFamily] = useState<FamilyInfo>({ parentTitle: '', fatherName: '', motherName: '', address: '' });
  const [groomBank, setGroomBank] = useState<BankAccountInfo>({ bankName: '', accountNumber: '', accountHolder: '' });
  const [brideBank, setBrideBank] = useState<BankAccountInfo>({ bankName: '', accountNumber: '', accountHolder: '' });

  const [message, setMessage] = useState({ text: '', type: '' });

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // === Fetch Data ===

  useEffect(() => {
    const fetchMyTenant = async () => {
      try {
        const token = localStorage.getItem('wedding_token');
        const headers = { Authorization: `Bearer ${token}` };
        const res = await fetch(`${API_URL}/api/tenants/my`, { headers });

        if (res.ok) {
          const tenants = await res.json();
          if (tenants.length > 0) {
            const t = tenants[0];
            setTenantId(t.id);
            setSlug(t.slug);
            setGroomName(t.groomName || '');
            setBrideName(t.brideName || '');
            setGroomTitle(t.groomTitle || '');
            setBrideTitle(t.brideTitle || '');
            setShowTitles(t.showTitles || false);
            setGroomAvatar(t.groomAvatar || '');
            setBrideAvatar(t.brideAvatar || '');
            if (t.config) {
              // Only keep valid config fields, discard legacy fields
              const { showIntroMessage, introMessage, weddingPartyDate, receptionTime,
                partyTime, showCountdown, venueAddress, showMap, showThankYou, thankYouMessage } = t.config;
              setConfig({ showIntroMessage, introMessage, weddingPartyDate, receptionTime,
                partyTime, showCountdown, venueAddress, showMap, showThankYou, thankYouMessage });
            }
            if (t.styleOverrides) setStyleOverrides(t.styleOverrides);

            // Load ceremonies
            if (t.ceremonies) setCeremonies(t.ceremonies);

            // Load families
            if (t.families) {
              const gf = t.families.find((f: any) => f.side === 'groom');
              const bf = t.families.find((f: any) => f.side === 'bride');
              if (gf) setGroomFamily({ parentTitle: gf.parentTitle || '', fatherName: gf.fatherName || '', motherName: gf.motherName || '', address: gf.address || '' });
              if (bf) setBrideFamily({ parentTitle: bf.parentTitle || '', fatherName: bf.fatherName || '', motherName: bf.motherName || '', address: bf.address || '' });
            }

            // Load bank accounts
            if (t.bankAccounts) {
              const ga = t.bankAccounts.find((a: any) => a.ownerType === 'groom');
              const ba = t.bankAccounts.find((a: any) => a.ownerType === 'bride');
              if (ga) setGroomBank({ bankName: ga.bankName || '', accountNumber: ga.accountNumber || '', accountHolder: ga.accountHolder || '' });
              if (ba) setBrideBank({ bankName: ba.bankName || '', accountNumber: ba.accountNumber || '', accountHolder: ba.accountHolder || '' });
            }
          }
        }
      } catch (error) {
        console.error('Error fetching tenant:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyTenant();
  }, []);

  // === Save All ===

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: '', type: '' });

    const token = localStorage.getItem('wedding_token');
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };

    try {
      // 1. Save tenant core data
      const tenantPayload: any = {
        groomName, brideName, groomTitle, brideTitle, showTitles,
        groomAvatar, brideAvatar, config, styleOverrides,
        templateSlug: 'romantic',
      };

      let currentTenantId = tenantId;

      if (!tenantId) {
        tenantPayload.slug = slug || groomName.toLowerCase() + '-' + brideName.toLowerCase();
        const res = await fetch(`${API_URL}/api/tenants`, {
          method: 'POST', headers, body: JSON.stringify(tenantPayload),
        });
        if (!res.ok) throw new Error((await res.json()).message || 'Lỗi tạo trang cưới');
        const saved = await res.json();
        currentTenantId = saved.id;
        setTenantId(saved.id);
        setSlug(saved.slug);
      } else {
        const res = await fetch(`${API_URL}/api/tenants/${tenantId}`, {
          method: 'PUT', headers, body: JSON.stringify(tenantPayload),
        });
        if (!res.ok) throw new Error((await res.json()).message || 'Lỗi cập nhật thông tin');
      }

      // 2. Save families
      await fetch(`${API_URL}/api/tenants/${currentTenantId}/families`, {
        method: 'PUT', headers,
        body: JSON.stringify({
          groomFamily: { side: 'groom', ...groomFamily },
          brideFamily: { side: 'bride', ...brideFamily },
        }),
      });

      // 3. Save ceremonies (delete existing + recreate)
      if (tenantId) {
        const existingRes = await fetch(`${API_URL}/api/tenants/${currentTenantId}/ceremonies`, { headers });
        if (existingRes.ok) {
          const existing = await existingRes.json();
          for (const c of existing) {
            await fetch(`${API_URL}/api/tenants/${currentTenantId}/ceremonies/${c.id}`, {
              method: 'DELETE', headers,
            });
          }
        }
      }
      for (const c of ceremonies) {
        await fetch(`${API_URL}/api/tenants/${currentTenantId}/ceremonies`, {
          method: 'POST', headers,
          body: JSON.stringify({ title: c.title, time: c.time, date: c.date, sortOrder: c.sortOrder }),
        });
      }

      // 4. Save bank accounts
      await fetch(`${API_URL}/api/tenants/${currentTenantId}/bank-accounts`, {
        method: 'PUT', headers,
        body: JSON.stringify({
          groomAccount: { ownerType: 'groom', ...groomBank },
          brideAccount: { ownerType: 'bride', ...brideBank },
        }),
      });

      setMessage({ text: 'Lưu thông tin thành công!', type: 'success' });

    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  // === Ceremony helpers ===

  const addCeremony = () => {
    setCeremonies([...ceremonies, { title: '', time: '', date: '', sortOrder: ceremonies.length }]);
  };

  const updateCeremony = (index: number, field: keyof Ceremony, value: string | number) => {
    const updated = [...ceremonies];
    (updated[index] as any)[field] = value;
    setCeremonies(updated);
  };

  const removeCeremony = (index: number) => {
    setCeremonies(ceremonies.filter((_, i) => i !== index));
  };

  // === Section Header Component ===

  function SectionHeader({ title, sectionKey, icon }: { title: string; sectionKey: string; icon: string }) {
    return (
      <div
        onClick={() => toggleSection(sectionKey)}
        style={{
          ...sectionTitleStyle, cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'space-between', userSelect: 'none',
        }}
      >
        <span><span style={{ marginRight: '0.5rem' }}>{icon}</span>{title}</span>
        {expandedSections[sectionKey] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 1rem', textAlign: 'center' }}>
        <div style={{ fontSize: '1.2rem', color: '#64748b' }}>Đang tải dữ liệu...</div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%', paddingBottom: '4rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '0.5rem' }}>
        💒 Thiết kế thiệp cưới
      </h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>
        Điền thông tin chi tiết về lễ cưới. Các thông tin sẽ hiển thị trên trang thiệp cưới của bạn.
      </p>

      {message.text && (
        <div style={{
          padding: '1rem', marginBottom: '2rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
          backgroundColor: message.type === 'success' ? '#dcfce7' : '#fee2e2',
          color: message.type === 'success' ? '#166534' : '#991b1b',
        }}>
          <AlertCircle size={20} />
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* ====== SECTION 1: SUBDOMAIN ====== */}
        <div style={cardStyle}>
          <h2 style={sectionTitleStyle}>🔗 Đường dẫn (Subdomain)</h2>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ color: '#64748b', whiteSpace: 'nowrap' }}>https://</span>
            <input
              type="text" value={slug} onChange={(e) => setSlug(e.target.value)}
              placeholder="ten-ban" disabled={!!tenantId}
              style={{ ...inputStyle, flex: 1, backgroundColor: tenantId ? '#f1f5f9' : 'white', cursor: tenantId ? 'not-allowed' : 'text' }}
            />
            <span style={{ color: '#64748b', whiteSpace: 'nowrap' }}>.weddingpage.vn</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.5rem' }}>
            {tenantId ? "Đường dẫn không thể thay đổi sau khi khởi tạo." : "Viết liền không dấu, dùng dấu gạch ngang (VD: minh-anh-thu-binh)"}
          </p>
        </div>

        {/* ====== SECTION 2: THÔNG TIN CƠ BẢN ====== */}
        <div style={cardStyle}>
          <SectionHeader title="Thông tin cơ bản" sectionKey="basic" icon="👤" />

          {expandedSections.basic && (
            <div>
              <div style={gridTwoCol}>
                <FormField label="Họ tên chú rể *">
                  <input type="text" value={groomName} onChange={(e) => setGroomName(e.target.value)} placeholder="Nguyễn Văn A" style={inputStyle} required />
                </FormField>
                <FormField label="Họ tên cô dâu *">
                  <input type="text" value={brideName} onChange={(e) => setBrideName(e.target.value)} placeholder="Trần Thị B" style={inputStyle} required />
                </FormField>
              </div>

              <div style={gridTwoCol}>
                <FormField label="Danh xưng chú rể">
                  <input type="text" value={groomTitle} onChange={(e) => setGroomTitle(e.target.value)} placeholder="Chú rể" style={inputStyle} />
                </FormField>
                <FormField label="Danh xưng cô dâu">
                  <input type="text" value={brideTitle} onChange={(e) => setBrideTitle(e.target.value)} placeholder="Cô dâu" style={inputStyle} />
                </FormField>
              </div>

              <ToggleSwitch checked={showTitles} onChange={setShowTitles} label="Hiển thị danh xưng trên thiệp" />

              <div style={{ ...gridTwoCol, marginTop: '1rem' }}>
                <FormField label="URL ảnh chú rể">
                  <input type="text" value={groomAvatar} onChange={(e) => setGroomAvatar(e.target.value)} placeholder="https://..." style={inputStyle} />
                </FormField>
                <FormField label="URL ảnh cô dâu">
                  <input type="text" value={brideAvatar} onChange={(e) => setBrideAvatar(e.target.value)} placeholder="https://..." style={inputStyle} />
                </FormField>
              </div>
            </div>
          )}
        </div>

        {/* ====== SECTION 3: THÔNG TIN GIA ĐÌNH ====== */}
        <div style={cardStyle}>
          <SectionHeader title="Thông tin gia đình" sectionKey="family" icon="👨‍👩‍👦" />

          {expandedSections.family && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Nhà trai */}
              <div style={subSectionStyle}>
                <div style={subSectionTitleStyle}>
                  <span style={{ fontSize: '1.1rem' }}>🤵</span> Nhà trai
                </div>
                <FormField label="Danh xưng">
                  <input type="text" value={groomFamily.parentTitle} onChange={(e) => setGroomFamily({ ...groomFamily, parentTitle: e.target.value })} placeholder="Ông/Bà" style={inputStyle} />
                </FormField>
                <div style={gridTwoCol}>
                  <FormField label="Tên ông (cha chú rể)">
                    <input type="text" value={groomFamily.fatherName} onChange={(e) => setGroomFamily({ ...groomFamily, fatherName: e.target.value })} style={inputStyle} />
                  </FormField>
                  <FormField label="Tên bà (mẹ chú rể)">
                    <input type="text" value={groomFamily.motherName} onChange={(e) => setGroomFamily({ ...groomFamily, motherName: e.target.value })} style={inputStyle} />
                  </FormField>
                </div>
                <FormField label="Địa chỉ">
                  <input type="text" value={groomFamily.address} onChange={(e) => setGroomFamily({ ...groomFamily, address: e.target.value })} placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/TP" style={inputStyle} />
                </FormField>
              </div>

              {/* Nhà gái */}
              <div style={subSectionStyle}>
                <div style={subSectionTitleStyle}>
                  <span style={{ fontSize: '1.1rem' }}>👰</span> Nhà gái
                </div>
                <FormField label="Danh xưng">
                  <input type="text" value={brideFamily.parentTitle} onChange={(e) => setBrideFamily({ ...brideFamily, parentTitle: e.target.value })} placeholder="Ông/Bà" style={inputStyle} />
                </FormField>
                <div style={gridTwoCol}>
                  <FormField label="Tên ông (cha cô dâu)">
                    <input type="text" value={brideFamily.fatherName} onChange={(e) => setBrideFamily({ ...brideFamily, fatherName: e.target.value })} style={inputStyle} />
                  </FormField>
                  <FormField label="Tên bà (mẹ cô dâu)">
                    <input type="text" value={brideFamily.motherName} onChange={(e) => setBrideFamily({ ...brideFamily, motherName: e.target.value })} style={inputStyle} />
                  </FormField>
                </div>
                <FormField label="Địa chỉ">
                  <input type="text" value={brideFamily.address} onChange={(e) => setBrideFamily({ ...brideFamily, address: e.target.value })} placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/TP" style={inputStyle} />
                </FormField>
              </div>
            </div>
          )}
        </div>

        {/* ====== SECTION 4: LỜI MỞ ĐẦU ====== */}
        <div style={cardStyle}>
          <SectionHeader title="Lời mở đầu thiệp" sectionKey="intro" icon="✉️" />

          {expandedSections.intro && (
            <div>
              <ToggleSwitch
                checked={config.showIntroMessage ?? false}
                onChange={(v) => setConfig({ ...config, showIntroMessage: v })}
                label="Hiển thị câu mở đầu trên thiệp"
              />
              {config.showIntroMessage && (
                <div style={{ marginTop: '1rem' }}>
                  <FormField label="Nội dung câu mở đầu">
                    <textarea
                      value={config.introMessage || ''} onChange={(e) => setConfig({ ...config, introMessage: e.target.value })}
                      rows={4}
                      placeholder={"Trân trọng kính mời quý khách đến dự bữa tiệc chung vui cùng gia đình chúng tôi nhân ngày lễ thành hôn của..."}
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </FormField>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ====== SECTION 5: LỄ CƯỚI ====== */}
        <div style={cardStyle}>
          <SectionHeader title="Lễ cưới" sectionKey="ceremony" icon="💍" />

          {expandedSections.ceremony && (
            <div>
              {ceremonies.length === 0 && (
                <p style={{ color: '#94a3b8', textAlign: 'center', padding: '1rem', fontStyle: 'italic' }}>
                  Chưa có lễ nào. Nhấn &quot;Thêm lễ&quot; để bắt đầu.
                </p>
              )}

              {ceremonies.map((ceremony, index) => (
                <div key={index} style={{ ...subSectionStyle, marginBottom: '1rem', position: 'relative' }}>
                  <button
                    type="button"
                    onClick={() => removeCeremony(index)}
                    style={{
                      position: 'absolute', top: '0.75rem', right: '0.75rem',
                      background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444',
                      padding: '0.25rem', borderRadius: '0.25rem',
                    }}
                    title="Xóa lễ"
                  >
                    <Trash2 size={18} />
                  </button>

                  <div style={subSectionTitleStyle}>Lễ #{index + 1}</div>

                  <FormField label="Tiêu đề lễ *">
                    <input
                      type="text" value={ceremony.title}
                      onChange={(e) => updateCeremony(index, 'title', e.target.value)}
                      placeholder="VD: Lễ Vu Quy, Lễ Thành Hôn..."
                      style={inputStyle} required
                    />
                  </FormField>

                  <div style={gridTwoCol}>
                    <FormField label="Thời gian">
                      <input type="time" value={ceremony.time} onChange={(e) => updateCeremony(index, 'time', e.target.value)} style={inputStyle} />
                    </FormField>
                    <FormField label="Ngày">
                      <input type="date" value={ceremony.date} onChange={(e) => updateCeremony(index, 'date', e.target.value)} style={inputStyle} />
                    </FormField>
                  </div>
                </div>
              ))}

              <button
                type="button" onClick={addCeremony}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  width: '100%', padding: '0.75rem', border: '2px dashed #cbd5e1', borderRadius: '0.5rem',
                  backgroundColor: 'transparent', cursor: 'pointer', color: '#64748b',
                  fontSize: '0.95rem', fontWeight: 500, transition: 'all 0.2s',
                }}
              >
                <Plus size={18} /> Thêm lễ
              </button>
            </div>
          )}
        </div>

        {/* ====== SECTION 6: TIỆC CƯỚI ====== */}
        <div style={cardStyle}>
          <SectionHeader title="Tiệc cưới" sectionKey="party" icon="🎉" />

          {expandedSections.party && (
            <div>
              <FormField label="Ngày tiệc cưới">
                <input type="date" value={config.weddingPartyDate || ''} onChange={(e) => setConfig({ ...config, weddingPartyDate: e.target.value })} style={inputStyle} />
              </FormField>

              <div style={gridTwoCol}>
                <FormField label="Thời gian đón khách">
                  <input type="time" value={config.receptionTime || ''} onChange={(e) => setConfig({ ...config, receptionTime: e.target.value })} style={inputStyle} />
                </FormField>
                <FormField label="Thời gian khai tiệc">
                  <input type="time" value={config.partyTime || ''} onChange={(e) => setConfig({ ...config, partyTime: e.target.value })} style={inputStyle} />
                </FormField>
              </div>

              <ToggleSwitch
                checked={config.showCountdown ?? false}
                onChange={(v) => setConfig({ ...config, showCountdown: v })}
                label="Hiển thị đồng hồ đếm ngược"
              />

              <div style={{ marginTop: '1rem' }}>
                <FormField label="Địa chỉ tiệc cưới">
                  <input type="text" value={config.venueAddress || ''} onChange={(e) => setConfig({ ...config, venueAddress: e.target.value })}
                    placeholder="Tên nhà hàng, địa chỉ chi tiết..." style={inputStyle} />
                </FormField>
              </div>

              <ToggleSwitch
                checked={config.showMap ?? false}
                onChange={(v) => setConfig({ ...config, showMap: v })}
                label="Hiển thị bản đồ địa điểm"
              />
            </div>
          )}
        </div>

        {/* ====== SECTION 7: TÀI KHOẢN NGÂN HÀNG ====== */}
        <div style={cardStyle}>
          <SectionHeader title="Tài khoản ngân hàng" sectionKey="bank" icon="🏦" />

          {expandedSections.bank && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Chú rể */}
              <div style={subSectionStyle}>
                <div style={subSectionTitleStyle}>
                  <span style={{ fontSize: '1.1rem' }}>🤵</span> Tài khoản chú rể
                </div>
                <FormField label="Tên ngân hàng">
                  <input type="text" value={groomBank.bankName} onChange={(e) => setGroomBank({ ...groomBank, bankName: e.target.value })} placeholder="VD: Vietcombank, Techcombank..." style={inputStyle} />
                </FormField>
                <div style={gridTwoCol}>
                  <FormField label="Số tài khoản">
                    <input type="text" value={groomBank.accountNumber} onChange={(e) => setGroomBank({ ...groomBank, accountNumber: e.target.value })} style={inputStyle} />
                  </FormField>
                  <FormField label="Tên chủ tài khoản">
                    <input type="text" value={groomBank.accountHolder} onChange={(e) => setGroomBank({ ...groomBank, accountHolder: e.target.value })} style={inputStyle} />
                  </FormField>
                </div>
              </div>

              {/* Cô dâu */}
              <div style={subSectionStyle}>
                <div style={subSectionTitleStyle}>
                  <span style={{ fontSize: '1.1rem' }}>👰</span> Tài khoản cô dâu
                </div>
                <FormField label="Tên ngân hàng">
                  <input type="text" value={brideBank.bankName} onChange={(e) => setBrideBank({ ...brideBank, bankName: e.target.value })} placeholder="VD: Vietcombank, Techcombank..." style={inputStyle} />
                </FormField>
                <div style={gridTwoCol}>
                  <FormField label="Số tài khoản">
                    <input type="text" value={brideBank.accountNumber} onChange={(e) => setBrideBank({ ...brideBank, accountNumber: e.target.value })} style={inputStyle} />
                  </FormField>
                  <FormField label="Tên chủ tài khoản">
                    <input type="text" value={brideBank.accountHolder} onChange={(e) => setBrideBank({ ...brideBank, accountHolder: e.target.value })} style={inputStyle} />
                  </FormField>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ====== SECTION 8: LỜI CẢM ƠN ====== */}
        <div style={cardStyle}>
          <SectionHeader title="Lời cảm ơn" sectionKey="thanks" icon="🙏" />

          {expandedSections.thanks && (
            <div>
              <ToggleSwitch
                checked={config.showThankYou ?? false}
                onChange={(v) => setConfig({ ...config, showThankYou: v })}
                label="Hiển thị lời cảm ơn trên thiệp"
              />
              {config.showThankYou && (
                <div style={{ marginTop: '1rem' }}>
                  <FormField label="Nội dung lời cảm ơn">
                    <textarea
                      value={config.thankYouMessage || ''} onChange={(e) => setConfig({ ...config, thankYouMessage: e.target.value })}
                      rows={3}
                      placeholder="Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi..."
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </FormField>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ====== SECTION: TÙY BIẾN GIAO DIỆN ====== */}
        <div style={cardStyle}>
          <SectionHeader title="Tùy biến giao diện" sectionKey="style" icon="🎨" />

          {expandedSections.style && (
            <div>
              <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.5rem' }}>
                <div style={{ flex: 1 }}>
                  <FormField label="Màu chủ đạo">
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <input type="color" value={styleOverrides.primaryColor} onChange={(e) => setStyleOverrides({ ...styleOverrides, primaryColor: e.target.value })}
                        style={{ width: '50px', height: '50px', padding: '0', border: 'none', borderRadius: '0.5rem', cursor: 'pointer' }} />
                      <span style={{ fontFamily: 'monospace', backgroundColor: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '0.5rem' }}>
                        {styleOverrides.primaryColor}
                      </span>
                    </div>
                  </FormField>
                </div>
                <div style={{ flex: 1 }}>
                  <FormField label="Phông chữ">
                    <select value={styleOverrides.fontFamily} onChange={(e) => setStyleOverrides({ ...styleOverrides, fontFamily: e.target.value })}
                      style={{ ...inputStyle, backgroundColor: 'white' }}>
                      <option value="sans-serif">Mặc định (Sans-serif)</option>
                      <option value="Playfair Display">Playfair Display (Sang trọng)</option>
                      <option value="Dancing Script">Dancing Script (Mềm mại)</option>
                      <option value="Montserrat">Montserrat (Hiện đại)</option>
                    </select>
                  </FormField>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ====== SAVE BUTTON ====== */}
        <button type="submit" disabled={saving} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
          backgroundColor: '#db2777', color: 'white', padding: '1rem 2rem', border: 'none', borderRadius: '0.75rem',
          fontSize: '1.1rem', fontWeight: 'bold', cursor: saving ? 'not-allowed' : 'pointer',
          boxShadow: '0 4px 14px -2px rgba(219, 39, 119, 0.4)', alignSelf: 'flex-end', opacity: saving ? 0.7 : 1,
          transition: 'all 0.2s',
        }}>
          <Save size={20} />
          {saving ? 'Đang lưu...' : 'Lưu lại thay đổi'}
        </button>

      </form>
    </div>
  );
}
