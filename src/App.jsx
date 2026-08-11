import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandTicker from './components/BrandTicker';
import Services from './components/Services';
import Process from './components/Process';
import ImpactStats from './components/ImpactStats';
import CaseStudies from './components/CaseStudies';
import CtaBanner from './components/CtaBanner';
import CampaignForm from './components/CampaignForm';
import Footer from './components/Footer';
import Threads from './components/Threads';

// Modals
import CreatorDiscoveryModal from './components/CreatorDiscoveryModal';
import RoiCalculatorModal from './components/RoiCalculatorModal';
import CaseStudyModal from './components/CaseStudyModal';
import ServiceDetailModal from './components/ServiceDetailModal';
import BriefSuccessModal from './components/BriefSuccessModal';
import AdminDashboardModal from './components/AdminDashboardModal';
import AdminLoginModal from './components/AdminLoginModal';

const INITIAL_SAMPLE_BRIEFS = [
  {
    refNumber: 'SMB-942180',
    companyName: 'Aura Gaming Studios',
    contactPerson: 'Sarah Jenkins',
    workEmail: 's.jenkins@auragaming.io',
    website: 'https://auragaming.io',
    campaignType: 'Influencer Marketing',
    budgetRange: '$50,000 - $100,000',
    targetAudience: '18-28 Gen Z Gamers, North America',
    campaignGoals: 'Brand Awareness',
    additionalDetails: 'Launching new multiplayer RPG. Need 25 Twitch & YouTube streamers for 3-day launch weekend.',
    status: 'In Review',
    date: '2026-08-11 14:30',
  },
  {
    refNumber: 'SMB-810392',
    companyName: 'Apex Athletics',
    contactPerson: 'Marcus Thorne',
    workEmail: 'm.thorne@apexfit.com',
    website: 'https://apexfit.com',
    campaignType: 'UGC Content Creation',
    budgetRange: '$15,000 - $50,000',
    targetAudience: '22-35 Fitness & Health, Global',
    campaignGoals: 'Direct Conversions & Sales',
    additionalDetails: 'Need 15 fitness creators for high-converting TikTok UGC ads.',
    status: 'Pending',
    date: '2026-08-11 11:15',
  },
  {
    refNumber: 'SMB-723049',
    companyName: 'FinPay Global App',
    contactPerson: 'Liam O’Connor',
    workEmail: 'l.oconnor@finpay.app',
    website: 'https://finpay.app',
    campaignType: 'App Install Campaign',
    budgetRange: '$5,000 - $15,000',
    targetAudience: '18-30 Tech & Finance',
    campaignGoals: 'App Downloads / Users',
    additionalDetails: 'Targeting 50k new app signups with promo code tracking.',
    status: 'Approved',
    date: '2026-08-10 18:45',
  },
];

const INITIAL_CREATORS = [
  {
    id: 1,
    name: 'Alex Rivera',
    handle: '@alexrivera_tech',
    niche: 'Gaming & Tech',
    platform: 'YouTube',
    followers: '1.2M',
    engagement: '9.4%',
    avgViews: '450K',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    badge: 'Verified Top Tier',
  },
  {
    id: 2,
    name: 'Sophia Chen',
    handle: '@sophiac_fintech',
    niche: 'Fintech & Lifestyle',
    platform: 'TikTok',
    followers: '890K',
    engagement: '11.2%',
    avgViews: '620K',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    badge: 'High Conversion Rate',
  },
  {
    id: 3,
    name: 'Marcus Vance',
    handle: '@marcusvance_gaming',
    niche: 'Gaming',
    platform: 'YouTube',
    followers: '2.5M',
    engagement: '14.8%',
    avgViews: '1.1M',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    badge: 'Esports Pro',
  },
  {
    id: 4,
    name: 'Elena Rostova',
    handle: '@elenaluxe',
    niche: 'Fashion & Lifestyle',
    platform: 'Instagram',
    followers: '650K',
    engagement: '8.1%',
    avgViews: '280K',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    badge: 'Luxury Fashion',
  },
  {
    id: 5,
    name: 'David Kim',
    handle: '@davidkim_apps',
    niche: 'Tech & Apps',
    platform: 'TikTok',
    followers: '1.4M',
    engagement: '10.5%',
    avgViews: '800K',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    badge: 'App Specialist',
  },
  {
    id: 6,
    name: 'Maya Lin',
    handle: '@mayalin_beauty',
    niche: 'Beauty & Lifestyle',
    platform: 'Instagram',
    followers: '920K',
    engagement: '9.8%',
    avgViews: '390K',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    badge: 'UGC Specialist',
  },
];

export default function App() {
  const [creatorsModalOpen, setCreatorsModalOpen] = useState(false);
  const [roiModalOpen, setRoiModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminLoginModalOpen, setAdminLoginModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [submittedBriefData, setSubmittedBriefData] = useState(null);

  // Persistent Campaign Brief Leads State
  const [campaignBriefs, setCampaignBriefs] = useState(() => {
    try {
      const saved = localStorage.getItem('socialo_campaign_briefs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_SAMPLE_BRIEFS;
  });

  // Persistent Creator Network List State
  const [creators, setCreators] = useState(() => {
    try {
      const saved = localStorage.getItem('socialo_creators_list');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_CREATORS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('socialo_campaign_briefs', JSON.stringify(campaignBriefs));
    } catch (e) {
      console.error(e);
    }
  }, [campaignBriefs]);

  useEffect(() => {
    try {
      localStorage.setItem('socialo_creators_list', JSON.stringify(creators));
    } catch (e) {
      console.error(e);
    }
  }, [creators]);

  const closeAllModals = () => {
    setCreatorsModalOpen(false);
    setRoiModalOpen(false);
    setAdminModalOpen(false);
    setAdminLoginModalOpen(false);
    setSelectedCaseStudy(null);
    setSelectedService(null);
    setSubmittedBriefData(null);
  };

  const isAnyModalOpen = Boolean(
    creatorsModalOpen || roiModalOpen || adminModalOpen || adminLoginModalOpen || selectedCaseStudy || selectedService || submittedBriefData
  );

  // Lock background scroll when modal is active
  useEffect(() => {
    if (isAnyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isAnyModalOpen]);

  // Global ESC key listener to close modals + Ctrl+Shift+A secret admin shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
      }
      // Secret Admin Shortcut: Ctrl + Shift + A
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        handleOpenAdminPortal();
      }
    };

    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        handleOpenAdminPortal();
      }
    };

    if (window.location.hash === '#admin') {
      handleOpenAdminPortal();
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isAdminAuthenticated]);

  // Trigger Admin Auth Flow
  const handleOpenAdminPortal = () => {
    closeAllModals();
    if (isAdminAuthenticated) {
      setAdminModalOpen(true);
    } else {
      setAdminLoginModalOpen(true);
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setAdminLoginModalOpen(false);
    setAdminModalOpen(true);
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setAdminModalOpen(false);
  };

  // Creator Management Handlers
  const handleAddCreator = (newCreator) => {
    setCreators((prev) => [newCreator, ...prev]);
  };

  const handleEditCreator = (updatedCreator) => {
    setCreators((prev) =>
      prev.map((c) => (c.id === updatedCreator.id ? updatedCreator : c))
    );
  };

  const handleDeleteCreator = (creatorId) => {
    setCreators((prev) => prev.filter((c) => c.id !== creatorId));
  };

  // Handle Form Submission -> Adds directly to Admin Leads
  const handleBriefSubmit = (newBriefData) => {
    const fullBriefObject = {
      ...newBriefData,
      status: 'Pending',
      date: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setCampaignBriefs((prev) => [fullBriefObject, ...prev]);
    setSubmittedBriefData(fullBriefObject);
  };

  // Update lead status in Admin Portal
  const handleUpdateBriefStatus = (refNumber, newStatus) => {
    setCampaignBriefs((prev) =>
      prev.map((b) => (b.refNumber === refNumber ? { ...b, status: newStatus } : b))
    );
  };

  // Delete lead from Admin Portal
  const handleDeleteBrief = (refNumber) => {
    setCampaignBriefs((prev) => prev.filter((b) => b.refNumber !== refNumber));
  };

  const handleSelectCreatorForBrief = (creator) => {
    closeAllModals();
    const formSection = document.querySelector('#campaign-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyRoiToForm = ({ budget, goal }) => {
    closeAllModals();
    const formSection = document.querySelector('#campaign-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Dynamic 3D WebGL Threads Animated Background Layer (Electric Orange Theme) */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.65,
        }}
      >
        <Threads
          color={[0.98, 0.45, 0.08]}
          amplitude={1.25}
          distance={0}
          enableMouseInteraction={true}
        />
      </div>

      {/* Navigation Header */}
      <Navbar
        onOpenCreators={() => {
          closeAllModals();
          setCreatorsModalOpen(true);
        }}
        onOpenRoiCalc={() => {
          closeAllModals();
          setRoiModalOpen(true);
        }}
        onCloseAllModals={closeAllModals}
      />

      {/* Main Page Sections */}
      <main style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <Hero
          onOpenCreators={() => {
            closeAllModals();
            setCreatorsModalOpen(true);
          }}
        />
        <BrandTicker />
        <Services onSelectService={(service) => {
          closeAllModals();
          setSelectedService(service);
        }} />
        <Process />
        <ImpactStats />
        <CaseStudies onSelectCaseStudy={(study) => {
          closeAllModals();
          setSelectedCaseStudy(study);
        }} />
        <CtaBanner />
        <CampaignForm onSubmitSuccess={handleBriefSubmit} />
      </main>

      {/* Footer */}
      <Footer
        onOpenCreators={() => {
          closeAllModals();
          setCreatorsModalOpen(true);
        }}
        onOpenRoiCalc={() => {
          closeAllModals();
          setRoiModalOpen(true);
        }}
        onOpenAdmin={handleOpenAdminPortal}
        onCloseAllModals={closeAllModals}
      />

      {/* Modals & Overlays */}
      <CreatorDiscoveryModal
        isOpen={creatorsModalOpen}
        onClose={() => setCreatorsModalOpen(false)}
        onSelectCreatorForBrief={handleSelectCreatorForBrief}
        creators={creators}
      />

      <RoiCalculatorModal
        isOpen={roiModalOpen}
        onClose={() => setRoiModalOpen(false)}
        onApplyToForm={handleApplyRoiToForm}
      />

      <AdminLoginModal
        isOpen={adminLoginModalOpen}
        onClose={() => setAdminLoginModalOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      <AdminDashboardModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        briefs={campaignBriefs}
        onUpdateStatus={handleUpdateBriefStatus}
        onDeleteBrief={handleDeleteBrief}
        onLogout={handleAdminLogout}
        creators={creators}
        onAddCreator={handleAddCreator}
        onEditCreator={handleEditCreator}
        onDeleteCreator={handleDeleteCreator}
      />

      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />

      <BriefSuccessModal
        data={submittedBriefData}
        onClose={() => setSubmittedBriefData(null)}
      />
    </div>
  );
}
