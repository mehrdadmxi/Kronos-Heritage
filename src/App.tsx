import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Download,
  Wand2,
  BookOpen,
  ArrowRight,
  Twitter,
  Linkedin,
  Instagram,
  Menu,
  Search,
  Camera,
  Compass,
  Globe,
} from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SUPPORTED_LANGUAGES } from './types/i18n';
import { LANDMARKS, Landmark } from './data/landmarks';
import { LandmarkCard } from './components/LandmarkCard';
import { LandmarkDetailModal } from './components/LandmarkDetailModal';
import { PhotoScannerModal } from './components/PhotoScannerModal';
import { SettingsModal } from './components/SettingsModal';
import { FirstLaunchModal } from './components/FirstLaunchModal';
import { AudioPlayerFloating } from './components/AudioPlayerFloating';
import { KronosMenuModal } from './components/KronosMenuModal';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4';

function AppContent() {
  const { language, t, isFirstLaunch, audioSpeed } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
  const [detailInitialTab, setDetailInitialTab] = useState<'overview' | 'research' | 'chat' | 'itinerary'>('overview');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('kronos_saved_landmarks');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Audio playback state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isPausedAudio, setIsPausedAudio] = useState(false);
  const [activeAudioTitle, setActiveAudioTitle] = useState<string | null>(null);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (currentAudioRef.current) {
      currentAudioRef.current.playbackRate = audioSpeed;
    }
  }, [audioSpeed]);

  const handleStopAudio = () => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
    setIsPausedAudio(false);
    setActiveAudioTitle(null);
  };

  const handleTogglePlayPause = () => {
    if (!currentAudioRef.current) return;
    if (currentAudioRef.current.paused) {
      currentAudioRef.current.play();
      setIsPausedAudio(false);
    } else {
      currentAudioRef.current.pause();
      setIsPausedAudio(true);
    }
  };

  const fallbackBrowserTTS = (text: string) => {
    if (!('speechSynthesis' in window)) {
      setIsPlayingAudio(false);
      setActiveAudioTitle(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langTags: Record<string, string> = {
      fa: 'fa-IR',
      en: 'en-US',
      ar: 'ar-SA',
      tr: 'tr-TR',
      zh: 'zh-CN',
      ru: 'ru-RU',
    };
    utterance.lang = langTags[language] || 'en-US';
    utterance.rate = audioSpeed;
    utterance.onend = () => {
      setIsPlayingAudio(false);
      setActiveAudioTitle(null);
    };
    utterance.onerror = () => {
      setIsPlayingAudio(false);
      setActiveAudioTitle(null);
    };
    window.speechSynthesis.speak(utterance);
  };

  const handlePlayAudio = async (text: string, title: string) => {
    if (activeAudioTitle === title && isPlayingAudio) {
      handleStopAudio();
      return;
    }

    handleStopAudio();
    setActiveAudioTitle(title);
    setIsPlayingAudio(true);
    setIsPausedAudio(false);

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language }),
      });
      const data = await res.json();
      if (data.audioData) {
        const audio = new Audio(`data:audio/wav;base64,${data.audioData}`);
        audio.playbackRate = audioSpeed;
        currentAudioRef.current = audio;
        audio.onended = () => {
          setIsPlayingAudio(false);
          setActiveAudioTitle(null);
          currentAudioRef.current = null;
        };
        audio.onerror = () => fallbackBrowserTTS(text);
        await audio.play();
        return;
      }
      fallbackBrowserTTS(text);
    } catch {
      fallbackBrowserTTS(text);
    }
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem('kronos_saved_landmarks', JSON.stringify(next));
      return next;
    });
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openLandmarkWithTab = (landmark: Landmark, tab: 'overview' | 'research' | 'chat' | 'itinerary' = 'overview') => {
    setDetailInitialTab(tab);
    setSelectedLandmark(landmark);
  };

  const handleToggleVideoMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isVideoMuted;
      setIsVideoMuted(!isVideoMuted);
    }
  };

  const filteredLandmarks = LANDMARKS.filter((landmark) => {
    if (activeFilter !== 'all' && landmark.era !== activeFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const localized = landmark.localized[language] || landmark.localized.en;
      return (
        localized.name.toLowerCase().includes(q) ||
        localized.originalName.toLowerCase().includes(q) ||
        localized.location.toLowerCase().includes(q) ||
        localized.shortDescription.toLowerCase().includes(q) ||
        landmark.yearBuilt.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const featuredLandmark = LANDMARKS[0];
  const featuredContent = featuredLandmark.localized[language] || featuredLandmark.localized.en;
  const currentLangMeta = SUPPORTED_LANGUAGES[language];

  const filters = [
    { id: 'all', label: t.filterAll },
    { id: 'antiquity', label: t.filterAntiquity },
    { id: 'medieval', label: t.filterMedieval },
    { id: 'renaissance', label: t.filterRenaissance },
    { id: 'unesco', label: t.filterModern },
  ];

  return (
    <div className="relative min-h-screen w-full bg-black text-white overflow-x-hidden">
      {/* Full-Screen Looping Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isVideoMuted}
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none grayscale contrast-110 brightness-75"
      >
        <source src={VIDEO_URL} type="video/mp4" />
      </video>

      {/* Monochrome Atmospheric Scrim */}
      <div className="fixed inset-0 z-[1] bg-black/35 pointer-events-none" />

      {/* TWO-PANEL SPLIT HERO */}
      <section id="explore" className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        
        {/* PRIMARY PANEL (52% desktop) */}
        <div className="relative w-full lg:w-[52%] min-h-screen flex flex-col">
          {/* Liquid Glass Strong Overlay */}
          <div className="liquid-glass-strong absolute inset-4 lg:inset-6 rounded-3xl pointer-events-none" />

          <div className="relative z-10 flex-1 flex flex-col justify-between p-8 sm:p-10 lg:p-12">
            
            {/* Top Nav */}
            <header className="flex items-center justify-between gap-4">
              <a
                href="#explore"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToCatalog();
                }}
                className="flex items-center gap-3 hover:scale-105 transition-transform min-w-0"
              >
                <img
                  src="/logo.png"
                  alt={t.brandName}
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover mix-blend-screen shrink-0"
                />
                <span className="font-semibold text-xl sm:text-2xl tracking-tight text-white truncate">
                  {t.brandName}
                </span>
              </a>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="liquid-glass rounded-full px-3.5 py-2 text-xs font-medium text-white flex items-center gap-1.5 hover:scale-105 transition-transform"
                  title={t.navSettings}
                >
                  <Globe className="w-3.5 h-3.5 text-white/80" />
                  <span className="hidden sm:inline">{currentLangMeta.nativeName}</span>
                </button>

                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="liquid-glass rounded-full px-4 py-2 text-xs font-medium text-white flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <Menu className="w-3.5 h-3.5 text-white" />
                  <span>{t.menuLabel}</span>
                </button>
              </div>
            </header>

            {/* Hero Center */}
            <div className="flex-1 flex flex-col items-center justify-center text-center py-6 px-2">
              <img
                src="/logo.png"
                alt={t.brandName}
                width={80}
                height={80}
                className="w-20 h-20 rounded-full object-cover mix-blend-screen mb-5"
              />

              <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-white leading-[1.08] text-balance max-w-xl">
                {t.heroSplitTop}
                <br />
                <em className="font-serif italic text-white/80">{t.heroSplitEmphasis}</em>
              </h1>

              {/* Search Bar + Photo Scanner Right Beside Search */}
              <div className="w-full max-w-lg mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="liquid-glass-strong flex-1 rounded-full px-3 py-1.5 flex items-center gap-2">
                  <Search className="w-4 h-4 text-white/60 shrink-0 mx-1" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') scrollToCatalog();
                    }}
                    placeholder={t.heroSearchPlaceholder}
                    className="w-full bg-transparent text-white placeholder-white/50 text-xs sm:text-sm focus:outline-none"
                  />
                  <button
                    onClick={scrollToCatalog}
                    className="bg-white text-black rounded-full px-4 py-1.5 text-xs font-medium hover:scale-105 active:scale-95 transition-transform whitespace-nowrap shrink-0"
                  >
                    {t.searchAction}
                  </button>
                </div>

                <button
                  onClick={() => setIsScannerOpen(true)}
                  className="liquid-glass-strong rounded-full px-4 py-2.5 text-xs font-medium text-white flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform whitespace-nowrap shrink-0"
                  title={t.scannerTitle}
                >
                  <Camera className="w-4 h-4 text-white shrink-0" />
                  <span>{t.actionScanner}</span>
                </button>
              </div>

              {/* Primary CTA */}
              <button
                onClick={scrollToCatalog}
                className="liquid-glass-strong rounded-full pl-5 pr-2.5 py-2.5 rtl:pl-2.5 rtl:pr-5 text-sm font-medium text-white flex items-center gap-3.5 hover:scale-105 active:scale-95 transition-transform mt-5"
              >
                <span>{t.navExplore}</span>
                <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                  <Download className="w-3.5 h-3.5 text-white" />
                </span>
              </button>

              {/* Three Feature Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
                <button
                  onClick={scrollToCatalog}
                  className="liquid-glass rounded-full px-4 py-1.5 text-xs text-white/80 hover:text-white hover:scale-105 transition-transform"
                >
                  {t.navCatalog}
                </button>
                <button
                  onClick={() =>
                    handlePlayAudio(
                      featuredContent.audioScript || featuredContent.shortDescription,
                      featuredContent.name
                    )
                  }
                  className="liquid-glass rounded-full px-4 py-1.5 text-xs text-white/80 hover:text-white hover:scale-105 transition-transform"
                >
                  {t.detailAudioNarration}
                </button>
                <button
                  onClick={() => setIsScannerOpen(true)}
                  className="liquid-glass rounded-full px-4 py-1.5 text-xs text-white/80 hover:text-white hover:scale-105 transition-transform"
                >
                  {t.actionScanner}
                </button>
              </div>
            </div>

            {/* Bottom Quote */}
            <div className="text-center space-y-2 pt-3">
              <div className="text-xs tracking-widest uppercase text-white/50">
                {t.quoteLabel}
              </div>
              <p className="text-sm sm:text-base text-white/90">
                <span className="font-display">{t.quoteLead}</span>
                <em className="font-serif italic text-white/80">{t.quoteEmphasis}</em>
              </p>
              <div className="flex items-center justify-center gap-3 pt-1">
                <span className="h-px w-8 bg-white/25" />
                <span className="text-[11px] tracking-[0.2em] uppercase text-white/50">
                  {t.quoteAuthor}
                </span>
                <span className="h-px w-8 bg-white/25" />
              </div>
            </div>

          </div>
        </div>

        {/* SECONDARY PANEL (48% desktop only) */}
        <aside className="hidden lg:flex lg:w-[48%] min-h-screen flex-col justify-between p-6 lg:p-8">
          
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="liquid-glass rounded-full px-4 py-2 flex items-center gap-4">
              <a
                href="#catalog"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToCatalog();
                }}
                aria-label="Twitter"
                className="text-white hover:text-white/80 transition-colors hover:scale-105 transition-transform"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="#catalog"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToCatalog();
                }}
                aria-label="LinkedIn"
                className="text-white hover:text-white/80 transition-colors hover:scale-105 transition-transform"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="#catalog"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToCatalog();
                }}
                aria-label="Instagram"
                className="text-white hover:text-white/80 transition-colors hover:scale-105 transition-transform"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={scrollToCatalog}
                aria-label={t.navCatalog}
                className="text-white hover:text-white/80 transition-colors hover:scale-105 transition-transform"
              >
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="liquid-glass rounded-full pl-2 pr-4 py-1.5 rtl:pl-4 rtl:pr-2 flex items-center gap-2.5 text-xs font-medium text-white hover:scale-105 transition-transform"
            >
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </span>
              <span>{t.navSettings}</span>
            </button>
          </div>

          {/* Multilingual Ecosystem Card */}
          <div className="mt-8">
            <div
              onClick={() => setIsSettingsOpen(true)}
              className="liquid-glass rounded-3xl p-5 w-60 space-y-2 hover:scale-105 transition-transform cursor-pointer"
            >
              <h2 className="text-sm font-medium text-white">{t.ecosystemTitle}</h2>
              <p className="text-xs text-white/60 leading-relaxed">{t.ecosystemDesc}</p>
            </div>
          </div>

          {/* Bottom Feature Section */}
          <div className="mt-auto">
            <div className="liquid-glass rounded-[2.5rem] p-4 space-y-3">
              
              {/* Side-by-side Feature Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => openLandmarkWithTab(featuredLandmark, 'research')}
                  className="liquid-glass rounded-3xl p-5 space-y-3 hover:scale-105 transition-transform cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Wand2 className="w-4 h-4 text-white" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium text-white">{t.detailResearchAction}</h3>
                    <p className="text-xs text-white/60 leading-relaxed line-clamp-2">
                      {t.researchCardDesc}
                    </p>
                  </div>
                </div>

                <div
                  onClick={() =>
                    handlePlayAudio(
                      featuredContent.audioScript || featuredContent.shortDescription,
                      featuredContent.name
                    )
                  }
                  className="liquid-glass rounded-3xl p-5 space-y-3 hover:scale-105 transition-transform cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-white" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium text-white">{t.cardListenAudio}</h3>
                    <p className="text-xs text-white/60 leading-relaxed line-clamp-2">
                      {t.audioCardDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Feature Card: Visual Landmark Scanner */}
              <div
                onClick={() => setIsScannerOpen(true)}
                className="liquid-glass rounded-3xl p-4 flex items-center justify-between gap-4 hover:scale-[1.02] transition-transform cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={featuredLandmark.imageUrl}
                    alt={featuredContent.name}
                    width={96}
                    height={64}
                    className="w-24 h-16 rounded-2xl object-cover grayscale contrast-110 shrink-0 bg-black"
                  />
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-sm font-medium text-white truncate">
                      {t.scannerCardTitle}
                    </h3>
                    <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">
                      {t.scannerCardDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsScannerOpen(true);
                  }}
                  aria-label={t.actionScanner}
                  className="liquid-glass w-9 h-9 rounded-full flex items-center justify-center text-white text-base font-medium hover:scale-105 transition-transform shrink-0"
                >
                  +
                </button>
              </div>

            </div>
          </div>

        </aside>

      </section>

      {/* MONUMENT CATALOG SECTION BELOW FOLD */}
      <section id="catalog" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="liquid-glass-strong rounded-[2.5rem] p-6 sm:p-8 lg:p-10 space-y-8">
          
          {/* Catalog Header & Era Filters */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs tracking-widest uppercase text-white/50 block">
                {t.navCatalog}
              </span>
              <h2 className="text-3xl sm:text-4xl text-white">
                <em className="font-serif italic">{t.catalogStatsMonuments}</em>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {filters.map((f) => {
                const isActive = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setActiveFilter(f.id)}
                    className={`rounded-full px-4 py-1.5 text-xs transition-transform hover:scale-105 whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-black font-medium'
                        : 'liquid-glass text-white/75 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards Grid */}
          {filteredLandmarks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLandmarks.map((landmark) => {
                const content = landmark.localized[language] || landmark.localized.en;
                const isPlaying = isPlayingAudio && activeAudioTitle === content.name;
                return (
                  <LandmarkCard
                    key={landmark.id}
                    landmark={landmark}
                    onSelect={(lm) => openLandmarkWithTab(lm, 'overview')}
                    onPlayAudio={(lm) => {
                      const text = lm.localized[language]?.audioScript || lm.localized[language]?.shortDescription || '';
                      handlePlayAudio(text, lm.localized[language]?.name || '');
                    }}
                    isPlayingAudio={isPlaying}
                    onToggleSave={handleToggleSave}
                    isSaved={savedIds.includes(landmark.id)}
                  />
                );
              })}
            </div>
          ) : (
            <div className="liquid-glass rounded-3xl py-16 px-4 text-center space-y-3">
              <Compass className="w-8 h-8 text-white/50 mx-auto" />
              <h3 className="text-lg font-medium text-white">{t.noMatchTitle}</h3>
              <p className="text-xs text-white/60 max-w-sm mx-auto">{t.noMatchDesc}</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="liquid-glass-strong rounded-full px-5 py-2 text-xs font-medium text-white hover:scale-105 transition-transform"
              >
                {t.resetFilters}
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Monochrome Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="liquid-glass rounded-3xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt={t.brandName}
              className="w-6 h-6 rounded-full object-cover mix-blend-screen"
            />
            <span className="font-medium text-white">{t.brandName}</span>
            <span className="hidden sm:inline text-white/40">·</span>
            <span className="hidden sm:inline">{t.brandTagline}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => setIsSettingsOpen(true)} className="hover:text-white transition-colors">
              {t.navSettings}
            </button>
            <button onClick={() => setIsScannerOpen(true)} className="hover:text-white transition-colors">
              {t.actionScanner}
            </button>
            <button onClick={scrollToCatalog} className="hover:text-white transition-colors">
              {t.navCatalog}
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Audio Narration Bar */}
      <AudioPlayerFloating
        isPlaying={isPlayingAudio}
        isPaused={isPausedAudio}
        title={activeAudioTitle}
        onTogglePlayPause={handleTogglePlayPause}
        onStop={handleStopAudio}
      />

      {/* Modals */}
      <FirstLaunchModal isOpen={isFirstLaunch} />

      <KronosMenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onExploreCatalog={scrollToCatalog}
        onOpenScanner={() => setIsScannerOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenFeaturedResearch={() => openLandmarkWithTab(featuredLandmark, 'research')}
        isVideoMuted={isVideoMuted}
        onToggleVideoMute={handleToggleVideoMute}
      />

      <LandmarkDetailModal
        landmark={selectedLandmark}
        initialTab={detailInitialTab}
        onClose={() => setSelectedLandmark(null)}
        onPlayAudio={(text, title) => handlePlayAudio(text, title)}
        isPlayingAudio={isPlayingAudio}
        activeAudioTitle={activeAudioTitle}
        onStopAudio={handleStopAudio}
      />

      <PhotoScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onPlayAudio={(text, title) => handlePlayAudio(text, title)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
