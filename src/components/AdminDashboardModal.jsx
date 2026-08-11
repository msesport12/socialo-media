import React, { useState, useRef } from 'react';
import { X, Search, ShieldCheck, Mail, Building, Download, Eye, Trash2, LogOut, Users, Plus, Edit2, Sparkles, Check, Upload, Image as ImageIcon } from 'lucide-react';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
];

const DEFAULT_PLACEHOLDER_AVATAR = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80';

export default function AdminDashboardModal({
  isOpen,
  onClose,
  briefs,
  onUpdateStatus,
  onDeleteBrief,
  onLogout,
  creators,
  onAddCreator,
  onEditCreator,
  onDeleteCreator,
}) {
  if (!isOpen) return null;

  const [activeAdminTab, setActiveAdminTab] = useState('leads'); // 'leads' | 'creators'

  // Leads state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedBriefDetail, setSelectedBriefDetail] = useState(null);

  // Creators state
  const [creatorSearch, setCreatorSearch] = useState('');
  const [creatorCategoryFilter, setCreatorCategoryFilter] = useState('All');
  const [creatorModalMode, setCreatorModalMode] = useState(null); // null | 'add' | 'edit'
  const [editingCreator, setEditingCreator] = useState(null);

  const fileInputRef = useRef(null);

  // Form State for Add/Edit Creator
  const [creatorForm, setCreatorForm] = useState({
    name: '',
    handle: '',
    niche: 'Gaming & Tech',
    platform: 'YouTube',
    followers: '500K',
    engagement: '8.5%',
    avgViews: '250K',
    badge: 'Verified Top Tier',
    avatar: PRESET_AVATARS[0],
  });

  const filteredBriefs = briefs.filter((brief) => {
    const matchesSearch =
      brief.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brief.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brief.workEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brief.refNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (brief.campaignType && brief.campaignType.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'All' || brief.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredCreators = creators.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(creatorSearch.toLowerCase()) ||
      c.handle.toLowerCase().includes(creatorSearch.toLowerCase()) ||
      c.niche.toLowerCase().includes(creatorSearch.toLowerCase());
    const matchesCat = creatorCategoryFilter === 'All' || c.niche.includes(creatorCategoryFilter);
    return matchesSearch && matchesCat;
  });

  const totalBudgetEstimate = briefs.reduce((acc, b) => {
    if (b.budgetRange?.includes('100,000')) return acc + 100000;
    if (b.budgetRange?.includes('50,000')) return acc + 50000;
    if (b.budgetRange?.includes('15,000')) return acc + 25000;
    if (b.budgetRange?.includes('5,000')) return acc + 10000;
    return acc + 15000;
  }, 0);

  const pendingCount = briefs.filter((b) => b.status === 'Pending').length;
  const inReviewCount = briefs.filter((b) => b.status === 'In Review').length;
  const approvedCount = briefs.filter((b) => b.status === 'Approved').length;

  const handleOpenAddCreator = () => {
    setEditingCreator(null);
    setCreatorForm({
      name: '',
      handle: '@',
      niche: 'Gaming & Tech',
      platform: 'YouTube',
      followers: '500K',
      engagement: '9.2%',
      avgViews: '300K',
      badge: 'Verified Top Tier',
      avatar: PRESET_AVATARS[Math.floor(Math.random() * PRESET_AVATARS.length)],
    });
    setCreatorModalMode('add');
  };

  const handleOpenEditCreator = (creator) => {
    setEditingCreator(creator);
    setCreatorForm({ ...creator });
    setCreatorModalMode('edit');
  };

  // Handle Photo File Upload (Converts uploaded image to base64 Data URL)
  const handlePhotoFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB. Please choose a smaller image.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setCreatorForm((prev) => ({
          ...prev,
          avatar: uploadEvent.target.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Delete / Remove Creator Photo
  const handleDeletePhoto = () => {
    setCreatorForm((prev) => ({
      ...prev,
      avatar: DEFAULT_PLACEHOLDER_AVATAR,
    }));
  };

  const handleSaveCreatorSubmit = (e) => {
    e.preventDefault();
    if (!creatorForm.name.trim() || !creatorForm.handle.trim()) return;

    if (creatorModalMode === 'add') {
      onAddCreator({
        ...creatorForm,
        id: Date.now(),
      });
    } else if (creatorModalMode === 'edit' && editingCreator) {
      onEditCreator({
        ...creatorForm,
        id: editingCreator.id,
      });
    }

    setCreatorModalMode(null);
    setEditingCreator(null);
  };

  const handleExportCSV = () => {
    const headers = ['Ref Number,Company,Contact Person,Email,Website,Campaign Type,Budget,Target Audience,Goals,Status,Date\n'];
    const rows = briefs.map(
      (b) =>
        `"${b.refNumber}","${b.companyName}","${b.contactPerson}","${b.workEmail}","${b.website || ''}","${b.campaignType || ''}","${b.budgetRange || ''}","${b.targetAudience || ''}","${b.campaignGoals || ''}","${b.status}","${b.date || ''}"`
    );
    const blob = new Blob([headers.concat(rows.join('\n')).join('')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Campaign_Leads_Export_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 3000,
        background: 'rgba(8, 5, 3, 0.92)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 20px',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '1150px',
          height: '86vh',
          maxHeight: '850px',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '24px',
          overflow: 'hidden',
          background: '#120D09',
          border: '1px solid rgba(249, 115, 22, 0.35)',
          boxShadow: '0 25px 60px rgba(255, 107, 0, 0.25)',
        }}
      >
        {/* Top Header */}
        <div
          style={{
            padding: '18px 28px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(22, 16, 12, 0.9)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(255, 107, 0, 0.4)',
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#FFFFFF' }}>
                  Admin Portal & Creator Manager
                </h2>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    background: 'rgba(74, 222, 128, 0.18)',
                    color: '#4ADE80',
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    border: '1px solid rgba(74, 222, 128, 0.3)',
                  }}
                >
                  AUTHENTICATED
                </span>
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Logged in as <strong>admin@socialo.media</strong>
              </p>
            </div>
          </div>

          {/* Admin Navigation Tabs */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '9999px',
              padding: '3px 5px',
            }}
          >
            <button
              onClick={() => setActiveAdminTab('leads')}
              style={{
                padding: '6px 14px',
                borderRadius: '9999px',
                fontSize: '0.8rem',
                fontWeight: activeAdminTab === 'leads' ? '700' : '500',
                background: activeAdminTab === 'leads' ? 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)' : 'transparent',
                color: '#FFFFFF',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              📋 Campaign Brief Leads ({briefs.length})
            </button>

            <button
              onClick={() => setActiveAdminTab('creators')}
              style={{
                padding: '6px 14px',
                borderRadius: '9999px',
                fontSize: '0.8rem',
                fontWeight: activeAdminTab === 'creators' ? '700' : '500',
                background: activeAdminTab === 'creators' ? 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)' : 'transparent',
                color: '#FFFFFF',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              👥 Creator Network ({creators.length})
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {activeAdminTab === 'leads' && (
              <button
                onClick={handleExportCSV}
                className="btn-secondary"
                style={{ padding: '7px 14px', fontSize: '0.8rem' }}
              >
                <Download size={14} /> Export CSV
              </button>
            )}

            {activeAdminTab === 'creators' && (
              <button
                onClick={handleOpenAddCreator}
                className="btn-primary"
                style={{ padding: '7px 14px', fontSize: '0.8rem' }}
              >
                <Plus size={14} /> Add New Creator
              </button>
            )}

            <button
              onClick={onLogout}
              style={{
                padding: '7px 12px',
                borderRadius: '9999px',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#F87171',
                fontSize: '0.78rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <LogOut size={13} /> Logout
            </button>

            <button
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: 'none',
                color: '#FFFFFF',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* TAB 1: CAMPAIGN LEADS MANAGER */}
        {activeAdminTab === 'leads' && (
          <>
            {/* Stats Row */}
            <div
              style={{
                padding: '14px 28px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '14px',
                background: 'rgba(16, 11, 8, 0.6)',
              }}
              className="admin-stats-grid"
            >
              <div className="glass-card" style={{ padding: '12px 16px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '600' }}>TOTAL LEADS</div>
                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#FFFFFF' }}>{briefs.length}</div>
              </div>

              <div className="glass-card" style={{ padding: '12px 16px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '600' }}>PENDING REVIEW</div>
                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#F97316' }}>{pendingCount}</div>
              </div>

              <div className="glass-card" style={{ padding: '12px 16px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '600' }}>IN REVIEW / APPROVED</div>
                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#4ADE80' }}>{inReviewCount + approvedCount}</div>
              </div>

              <div className="glass-card" style={{ padding: '12px 16px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '600' }}>EST. PIPELINE VALUE</div>
                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#F59E0B' }}>
                  ${totalBudgetEstimate.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Filters & Search Row */}
            <div
              style={{
                padding: '12px 28px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'rgba(22, 16, 12, 0.9)',
                  border: '1px solid rgba(249, 115, 22, 0.25)',
                  borderRadius: '10px',
                  padding: '8px 14px',
                  minWidth: '280px',
                }}
              >
                <Search size={16} color="#F97316" />
                <input
                  type="text"
                  placeholder="Search by company, name, email, ref code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#FFFFFF',
                    outline: 'none',
                    fontSize: '0.85rem',
                    width: '100%',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto' }}>
                {['All', 'Pending', 'In Review', 'Approved', 'Contacted'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      fontSize: '0.78rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      background: statusFilter === status ? 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)' : 'rgba(255, 255, 255, 0.04)',
                      color: statusFilter === status ? '#FFFFFF' : 'var(--text-muted)',
                      border: statusFilter === status ? '1px solid #FF6B00' : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Leads Table */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px' }}>
              {filteredBriefs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
                  <Building size={36} color="var(--text-dim)" style={{ marginBottom: '10px' }} />
                  <p style={{ fontSize: '0.95rem' }}>No campaign briefs found matching your filter.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {filteredBriefs.map((brief) => (
                    <div
                      key={brief.id || brief.refNumber}
                      className="glass-card admin-table-row"
                      style={{
                        padding: '16px 20px',
                        borderRadius: '16px',
                        display: 'grid',
                        gridTemplateColumns: '1.1fr 1.2fr 1.2fr 1fr 1fr auto',
                        gap: '16px',
                        alignItems: 'center',
                        background: 'rgba(22, 16, 12, 0.7)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      <div>
                        <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#F97316', display: 'block' }}>
                          {brief.refNumber}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {brief.date || 'Just now'}
                        </span>
                      </div>

                      <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#FFFFFF' }}>{brief.companyName}</h4>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{brief.contactPerson}</p>
                      </div>

                      <div>
                        <p style={{ fontSize: '0.8rem', color: '#F8FAFC', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Mail size={12} color="#F97316" /> {brief.workEmail}
                        </p>
                        {brief.website && (
                          <a href={brief.website} target="_blank" rel="noreferrer" style={{ fontSize: '0.72rem', color: '#FB923C', textDecoration: 'underline' }}>
                            {brief.website}
                          </a>
                        )}
                      </div>

                      <div>
                        <span style={{ fontSize: '0.8rem', fontWeight: '600', color: '#FFFFFF', display: 'block' }}>
                          {brief.campaignType || 'Influencer Marketing'}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#4ADE80', fontWeight: '600' }}>
                          {brief.budgetRange || '$15k - $50k'}
                        </span>
                      </div>

                      <div>
                        <select
                          value={brief.status || 'Pending'}
                          onChange={(e) => onUpdateStatus(brief.refNumber, e.target.value)}
                          style={{
                            padding: '5px 10px',
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            outline: 'none',
                            cursor: 'pointer',
                            background:
                              brief.status === 'Approved' ? 'rgba(74, 222, 128, 0.2)' :
                              brief.status === 'In Review' ? 'rgba(245, 158, 11, 0.2)' :
                              brief.status === 'Contacted' ? 'rgba(56, 189, 248, 0.2)' :
                              'rgba(249, 115, 22, 0.2)',
                            color:
                              brief.status === 'Approved' ? '#4ADE80' :
                              brief.status === 'In Review' ? '#F59E0B' :
                              brief.status === 'Contacted' ? '#38BDF8' :
                              '#F97316',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                          }}
                        >
                          <option value="Pending" style={{ background: '#120D09', color: '#F97316' }}>Pending</option>
                          <option value="In Review" style={{ background: '#120D09', color: '#F59E0B' }}>In Review</option>
                          <option value="Approved" style={{ background: '#120D09', color: '#4ADE80' }}>Approved</option>
                          <option value="Contacted" style={{ background: '#120D09', color: '#38BDF8' }}>Contacted</option>
                        </select>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button
                          onClick={() => setSelectedBriefDetail(brief)}
                          style={{
                            padding: '6px 10px',
                            borderRadius: '8px',
                            background: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid rgba(255, 255, 255, 0.12)',
                            color: '#FFFFFF',
                            cursor: 'pointer',
                            fontSize: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <Eye size={13} /> View
                        </button>

                        <button
                          onClick={() => onDeleteBrief(brief.refNumber)}
                          style={{
                            padding: '6px',
                            borderRadius: '8px',
                            background: 'rgba(239, 68, 68, 0.12)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            color: '#EF4444',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* TAB 2: CREATOR NETWORK MANAGER */}
        {activeAdminTab === 'creators' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* Search & Add Bar */}
            <div
              style={{
                padding: '14px 28px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
                background: 'rgba(16, 11, 8, 0.5)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'rgba(22, 16, 12, 0.9)',
                  border: '1px solid rgba(249, 115, 22, 0.25)',
                  borderRadius: '10px',
                  padding: '8px 14px',
                  minWidth: '280px',
                }}
              >
                <Search size={16} color="#F97316" />
                <input
                  type="text"
                  placeholder="Search creator name, handle, or niche..."
                  value={creatorSearch}
                  onChange={(e) => setCreatorSearch(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#FFFFFF',
                    outline: 'none',
                    fontSize: '0.85rem',
                    width: '100%',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto' }}>
                {['All', 'Gaming', 'Fintech', 'Tech', 'Fashion', 'Lifestyle', 'Beauty'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCreatorCategoryFilter(cat)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      fontSize: '0.78rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      background: creatorCategoryFilter === cat ? 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)' : 'rgba(255, 255, 255, 0.04)',
                      color: creatorCategoryFilter === cat ? '#FFFFFF' : 'var(--text-muted)',
                      border: creatorCategoryFilter === cat ? '1px solid #FF6B00' : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Creator List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: '16px',
                }}
              >
                {filteredCreators.map((creator) => (
                  <div
                    key={creator.id}
                    className="glass-card"
                    style={{
                      padding: '18px',
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '14px',
                      background: 'rgba(22, 16, 12, 0.7)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        style={{
                          width: '52px',
                          height: '52px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '2px solid #F97316',
                        }}
                      />
                      <div>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#FFFFFF' }}>{creator.name}</h4>
                        <p style={{ fontSize: '0.78rem', color: '#FB923C', fontWeight: '600' }}>{creator.handle}</p>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {creator.niche} • <span style={{ color: '#FFFFFF', fontWeight: '700' }}>{creator.followers}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <button
                        onClick={() => handleOpenEditCreator(creator)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          background: 'rgba(249, 115, 22, 0.18)',
                          border: '1px solid rgba(249, 115, 22, 0.35)',
                          color: '#FB923C',
                          cursor: 'pointer',
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Edit2 size={13} /> Edit
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete creator "${creator.name}"?`)) {
                            onDeleteCreator(creator.id);
                          }
                        }}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          background: 'rgba(239, 68, 68, 0.15)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          color: '#EF4444',
                          cursor: 'pointer',
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Creator Modal Form */}
      {creatorModalMode && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 3500,
            background: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setCreatorModalMode(null);
          }}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '580px',
              borderRadius: '20px',
              padding: '28px',
              background: '#16100C',
              border: '1px solid rgba(249, 115, 22, 0.4)',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={20} color="#F97316" />
                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#FFFFFF' }}>
                  {creatorModalMode === 'add' ? 'Add New Creator' : 'Edit Creator Profile'}
                </h3>
              </div>
              <button
                onClick={() => setCreatorModalMode(null)}
                style={{ background: 'transparent', border: 'none', color: '#FFFFFF', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveCreatorSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Photo Upload & Live Avatar Management Section */}
              <div
                style={{
                  padding: '16px',
                  background: 'rgba(22, 16, 12, 0.8)',
                  borderRadius: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                }}
              >
                {/* Live Preview Avatar */}
                <div style={{ position: 'relative' }}>
                  <img
                    src={creatorForm.avatar || DEFAULT_PLACEHOLDER_AVATAR}
                    alt="Creator Preview"
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '3px solid #F97316',
                      boxShadow: '0 4px 14px rgba(249, 115, 22, 0.3)',
                    }}
                  />
                  {creatorForm.avatar && creatorForm.avatar !== DEFAULT_PLACEHOLDER_AVATAR && (
                    <button
                      type="button"
                      onClick={handleDeletePhoto}
                      title="Delete / Reset Photo"
                      style={{
                        position: 'absolute',
                        top: '-4px',
                        right: '-4px',
                        background: '#EF4444',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '50%',
                        width: '22px',
                        height: '22px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                      }}
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '6px' }}>
                    Creator Profile Photo
                  </label>

                  {/* Hidden File Input */}
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handlePhotoFileUpload}
                    style={{ display: 'none' }}
                  />

                  {/* Action Buttons: Upload & Delete */}
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        padding: '7px 14px',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #FF6B00 0%, #EA580C 100%)',
                        color: '#FFFFFF',
                        border: 'none',
                        fontSize: '0.78rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Upload size={13} /> Upload New Photo
                    </button>

                    <button
                      type="button"
                      onClick={handleDeletePhoto}
                      style={{
                        padding: '7px 12px',
                        borderRadius: '8px',
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        color: '#F87171',
                        fontSize: '0.78rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Trash2 size={13} /> Delete Photo
                    </button>
                  </div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Supports JPG, PNG, WEBP files up to 5MB.
                  </p>
                </div>
              </div>

              {/* Creator Name & Handle */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '4px' }}>
                    Creator Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={creatorForm.name}
                    onChange={(e) => setCreatorForm({ ...creatorForm, name: e.target.value })}
                    placeholder="e.g. Alex Rivera"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '10px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '4px' }}>
                    Social Handle *
                  </label>
                  <input
                    type="text"
                    required
                    value={creatorForm.handle}
                    onChange={(e) => setCreatorForm({ ...creatorForm, handle: e.target.value })}
                    placeholder="e.g. @alexrivera_tech"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '10px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              {/* Niche & Platform */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '4px' }}>
                    Niche / Category
                  </label>
                  <select
                    value={creatorForm.niche}
                    onChange={(e) => setCreatorForm({ ...creatorForm, niche: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '10px',
                      background: '#120D09',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  >
                    <option value="Gaming & Tech">Gaming & Tech</option>
                    <option value="Fintech & Lifestyle">Fintech & Lifestyle</option>
                    <option value="Gaming">Gaming</option>
                    <option value="Fashion & Lifestyle">Fashion & Lifestyle</option>
                    <option value="Tech & Apps">Tech & Apps</option>
                    <option value="Beauty & Lifestyle">Beauty & Lifestyle</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '4px' }}>
                    Primary Platform
                  </label>
                  <select
                    value={creatorForm.platform}
                    onChange={(e) => setCreatorForm({ ...creatorForm, platform: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '10px',
                      background: '#120D09',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      outline: 'none',
                    }}
                  >
                    <option value="YouTube">YouTube</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Instagram">Instagram</option>
                  </select>
                </div>
              </div>

              {/* Followers, Eng Rate, Avg Views */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '4px' }}>
                    Followers
                  </label>
                  <input
                    type="text"
                    value={creatorForm.followers}
                    onChange={(e) => setCreatorForm({ ...creatorForm, followers: e.target.value })}
                    placeholder="1.2M"
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.82rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '4px' }}>
                    Engagement
                  </label>
                  <input
                    type="text"
                    value={creatorForm.engagement}
                    onChange={(e) => setCreatorForm({ ...creatorForm, engagement: e.target.value })}
                    placeholder="9.4%"
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.82rem',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '4px' }}>
                    Avg Views
                  </label>
                  <input
                    type="text"
                    value={creatorForm.avgViews}
                    onChange={(e) => setCreatorForm({ ...creatorForm, avgViews: e.target.value })}
                    placeholder="450K"
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: 'rgba(22, 16, 12, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFFFFF',
                      fontSize: '0.82rem',
                    }}
                  />
                </div>
              </div>

              {/* Preset Avatars Row */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '6px' }}>
                  Or Choose Preset Stock Photo:
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {PRESET_AVATARS.map((url, idx) => (
                    <img
                      key={idx}
                      src={url}
                      alt="Preset Avatar"
                      onClick={() => setCreatorForm({ ...creatorForm, avatar: url })}
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        cursor: 'pointer',
                        border: creatorForm.avatar === url ? '2px solid #FF6B00' : '2px solid transparent',
                        opacity: creatorForm.avatar === url ? 1 : 0.5,
                      }}
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', padding: '11px', fontSize: '0.88rem', marginTop: '6px' }}
              >
                {creatorModalMode === 'add' ? 'Save New Creator' : 'Update Creator Profile'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Nested Modal: Full Campaign Brief Details */}
      {selectedBriefDetail && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 3500,
            background: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedBriefDetail(null); }}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '650px',
              borderRadius: '20px',
              padding: '28px',
              background: '#16100C',
              border: '1px solid rgba(249, 115, 22, 0.4)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <span style={{ fontSize: '0.78rem', color: '#F97316', fontWeight: '800' }}>
                  REF: {selectedBriefDetail.refNumber}
                </span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#FFFFFF' }}>
                  {selectedBriefDetail.companyName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedBriefDetail(null)}
                style={{ background: 'transparent', border: 'none', color: '#FFFFFF', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div style={{ padding: '12px', background: 'rgba(22, 16, 12, 0.8)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Contact Person</div>
                <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#FFFFFF' }}>{selectedBriefDetail.contactPerson}</div>
              </div>

              <div style={{ padding: '12px', background: 'rgba(22, 16, 12, 0.8)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Work Email</div>
                <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#FFFFFF' }}>{selectedBriefDetail.workEmail}</div>
              </div>

              <div style={{ padding: '12px', background: 'rgba(22, 16, 12, 0.8)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Campaign Type</div>
                <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#F97316' }}>{selectedBriefDetail.campaignType || 'N/A'}</div>
              </div>

              <div style={{ padding: '12px', background: 'rgba(22, 16, 12, 0.8)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Budget Range</div>
                <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#4ADE80' }}>{selectedBriefDetail.budgetRange || 'N/A'}</div>
              </div>

              <div style={{ padding: '12px', background: 'rgba(22, 16, 12, 0.8)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Target Audience</div>
                <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#FFFFFF' }}>{selectedBriefDetail.targetAudience || 'General'}</div>
              </div>

              <div style={{ padding: '12px', background: 'rgba(22, 16, 12, 0.8)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Primary Goal</div>
                <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#FB923C' }}>{selectedBriefDetail.campaignGoals || 'Conversions'}</div>
              </div>
            </div>

            {selectedBriefDetail.additionalDetails && (
              <div style={{ padding: '14px', background: 'rgba(22, 16, 12, 0.8)', borderRadius: '12px', marginBottom: '20px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Additional Client Requirements</div>
                <p style={{ fontSize: '0.85rem', color: '#F8FAFC', lineHeight: '1.5' }}>{selectedBriefDetail.additionalDetails}</p>
              </div>
            )}

            <button
              onClick={() => setSelectedBriefDetail(null)}
              className="btn-primary"
              style={{ width: '100%', padding: '10px', fontSize: '0.85rem' }}
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 992px) {
          .admin-table-row {
            grid-template-columns: 1fr 1fr !important;
          }
          .admin-stats-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
