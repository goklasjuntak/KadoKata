import { useEffect, useMemo, useState } from 'react';
import CredentialBuilder from './components/CredentialBuilder';
import DonateModal from './components/DonateModal';
import FaqSection from './components/FaqSection';
import IntroSplash from './components/IntroSplash';
import ManifestoSection from './components/ManifestoSection';
import Navbar from './components/Navbar';
import RecipientCredentialView from './components/RecipientCredentialView';
import ScrollShowcase from './components/ScrollShowcase';
import ShareModal from './components/ShareModal';
import Snowfall from './components/Snowfall';
import { decodeCredential } from './utils/shareUrl';
import { fetchGreetingFromSupabase } from './utils/supabase';

export default function App() {
  const [forceStudio, setForceStudio] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState('card-1');
  const [shareData, setShareData] = useState(null);
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [isDarkNav, setIsDarkNav] = useState(false);

  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const shortId = urlParams.get('id');
  const fallbackCredential = useMemo(
    () => decodeCredential(urlParams.get('k')),
    [urlParams]
  );

  const [dbCredential, setDbCredential] = useState(null);
  const [loadingDb, setLoadingDb] = useState(Boolean(shortId));

  useEffect(() => {
    if (!shortId) return;
    let active = true;
    fetchGreetingFromSupabase(shortId)
      .then((data) => {
        if (active) {
          setDbCredential(data);
          setLoadingDb(false);
        }
      })
      .catch(() => {
        if (active) setLoadingDb(false);
      });
    return () => {
      active = false;
    };
  }, [shortId]);

  const sharedCredential = dbCredential || fallbackCredential;

  useEffect(() => {
    if (loadingDb && !forceStudio) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#0B1D16] via-[#132A21] to-[#231015] text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/25 border-t-[#EFCEBE]" />
        <p className="mt-4 text-sm font-medium text-white/75">
          Membuka KadoKata...
        </p>
      </div>
    );
  }

  if (sharedCredential && !forceStudio) {
      document.title = `Untuk ${sharedCredential.to} - KadoKata`;
    } else {
      document.title = 'KadoKata - Kado Ucapan Natal';
    }
  }, [sharedCredential, forceStudio]);

  useEffect(() => {
    const onScroll = () => {
      const manifesto = document.getElementById('manifesto');
      if (!manifesto) {
        setIsDarkNav(false);
        return;
      }
      const rect = manifesto.getBoundingClientRect();
      setIsDarkNav(rect.top <= 60);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCreateOwn = () => {
    const url = new URL(window.location.href);
    url.search = '';
    window.history.replaceState({}, '', url.toString());
    setForceStudio(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loadingDb && !forceStudio) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#0B1D16] via-[#132A21] to-[#231015] text-white">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/25 border-t-[#EFCEBE]" />
        <p className="mt-4 text-sm font-medium text-white/75">
          Membuka KadoKata...
        </p>
      </div>
    );
  }

  if (sharedCredential && !forceStudio) {
    return (
      <RecipientCredentialView
        credential={sharedCredential}
        onCreateOwn={handleCreateOwn}
      />
    );
  }

  return (
    <div id="top" className="min-h-screen bg-[#F1ECEA] text-[#1F2430]">
      <IntroSplash />
      <Snowfall color="#FFFFFF" count={26} fixed />
      <Navbar isDark={isDarkNav} onOpenDonate={() => setShowDonateModal(true)} />

      <ScrollShowcase
        selectedCardId={selectedCardId}
        onSelectCard={setSelectedCardId}
      />

      <CredentialBuilder
        selectedCardId={selectedCardId}
        onSelectCard={setSelectedCardId}
        onShareReady={setShareData}
      />

      <FaqSection />

      <ManifestoSection />

      {shareData && (
        <ShareModal shareData={shareData} onClose={() => setShareData(null)} />
      )}

      {showDonateModal && (
        <DonateModal onClose={() => setShowDonateModal(false)} />
      )}
    </div>
  );
}
