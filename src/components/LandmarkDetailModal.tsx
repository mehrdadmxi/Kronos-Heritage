import React, { useState, useEffect } from 'react';
import { Landmark } from '../data/landmarks';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../types/i18n';
import {
  X,
  Volume2,
  Square,
  Search,
  Sparkles,
  MapPin,
  Compass,
  Send,
  ExternalLink,
  BookOpen,
  Info,
  Clock,
  Navigation,
} from 'lucide-react';

interface LandmarkDetailModalProps {
  landmark: Landmark | null;
  initialTab?: 'overview' | 'research' | 'chat' | 'itinerary';
  onClose: () => void;
  onPlayAudio: (text: string, title: string) => void;
  isPlayingAudio: boolean;
  activeAudioTitle: string | null;
  onStopAudio: () => void;
}

export const LandmarkDetailModal: React.FC<LandmarkDetailModalProps> = ({
  landmark,
  initialTab = 'overview',
  onClose,
  onPlayAudio,
  isPlayingAudio,
  activeAudioTitle,
  onStopAudio,
}) => {
  const { language, t, audioSpeed, setAudioSpeed } = useLanguage();

  const [activeTab, setActiveTab] = useState<'overview' | 'research' | 'chat' | 'itinerary'>(initialTab);
  const [researchData, setResearchData] = useState<{ narrative: string; citations: { title: string; url: string }[] } | null>(null);
  const [isResearching, setIsResearching] = useState(false);

  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatSending, setIsChatSending] = useState(false);

  const [itineraryData, setItineraryData] = useState<any | null>(null);
  const [isGeneratingItinerary, setIsGeneratingItinerary] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
    setResearchData(null);
    setChatMessages([]);
    setItineraryData(null);
  }, [landmark?.id, initialTab]);

  useEffect(() => {
    if (landmark && activeTab === 'research' && !researchData && !isResearching) {
      handlePerformResearch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, landmark?.id]);

  if (!landmark) return null;

  const content = landmark.localized[language] || landmark.localized.en;
  const currentLanguageMeta = SUPPORTED_LANGUAGES[language];
  const isThisAudioPlaying = isPlayingAudio && activeAudioTitle === content.name;

  const handlePerformResearch = async () => {
    setIsResearching(true);
    try {
      const res = await fetch('/api/search-grounded-landmark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          landmarkName: content.name,
          originalName: content.originalName,
          language,
        }),
      });
      const data = await res.json();
      if (data.narrative) {
        setResearchData({
          narrative: data.narrative,
          citations: data.citations || [],
        });
      }
    } catch (err) {
      console.error('Search grounding error:', err);
    } finally {
      setIsResearching(false);
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatSending) return;

    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setIsChatSending(true);

    try {
      const res = await fetch('/api/historian-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          landmarkName: content.name,
          message: userMsg,
          language,
        }),
      });
      const data = await res.json();
      if (data.reply) {
        setChatMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      }
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setIsChatSending(false);
    }
  };

  const handleGenerateItinerary = async () => {
    setIsGeneratingItinerary(true);
    try {
      const res = await fetch('/api/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          landmarkName: content.name,
          days: 1,
          language,
        }),
      });
      const data = await res.json();
      setItineraryData(data);
    } catch (err) {
      console.error('Itinerary error:', err);
    } finally {
      setIsGeneratingItinerary(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="liquid-glass-strong w-full max-w-4xl max-h-[92vh] rounded-[2rem] flex flex-col overflow-hidden text-white">
        
        {/* Modal Top Bar */}
        <div className="px-6 py-4 flex items-center justify-between gap-4 shrink-0 bg-white/[0.02]">
          <div className="flex items-center gap-2.5">
            <span className="liquid-glass rounded-full px-3 py-1 text-[11px] tracking-wider uppercase text-white/80">
              {landmark.accessionNumber}
            </span>
            <span className="text-xs text-white/40">·</span>
            <span className="text-xs text-white/70 font-medium truncate max-w-[200px] sm:max-w-none">
              {content.period}
            </span>
          </div>

          <button
            onClick={onClose}
            className="liquid-glass w-9 h-9 rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
            title={t.detailClose}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          
          {/* Header Visual & Title */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            <div className="lg:col-span-5 relative aspect-4/3 rounded-3xl overflow-hidden bg-black/40">
              <img
                src={landmark.imageUrl}
                alt={content.name}
                className="w-full h-full object-cover grayscale contrast-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 liquid-glass rounded-full text-white text-[11px] flex items-center justify-between">
                <span>{landmark.yearBuilt}</span>
                <span className="truncate max-w-[150px] text-white/80">{content.location}</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <span className="text-xs text-white/50 tracking-wider block">
                  {content.originalName}
                </span>
                <h2 className="text-2xl sm:text-3xl text-white leading-tight">
                  <em className="font-serif italic">{content.name}</em>
                </h2>
              </div>

              {/* Natural AI Audio Narration Strip */}
              <div className="liquid-glass rounded-3xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                      <Volume2 className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-white">
                      {t.detailAudioNarration}
                    </span>
                  </div>
                  <span className="text-[11px] text-white/60 truncate">
                    {currentLanguageMeta.voiceInfo}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => {
                      if (isThisAudioPlaying) {
                        onStopAudio();
                      } else {
                        onPlayAudio(content.audioScript || content.shortDescription, content.name);
                      }
                    }}
                    className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full transition-transform hover:scale-105 active:scale-95 ${
                      isThisAudioPlaying
                        ? 'bg-white text-black animate-pulse'
                        : 'liquid-glass-strong text-white'
                    }`}
                  >
                    {isThisAudioPlaying ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        <span>{t.cardStopAudio}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{t.cardListenAudio}</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1 text-[11px]">
                    {[0.8, 1.0, 1.25, 1.5].map((spd) => (
                      <button
                        key={spd}
                        onClick={() => setAudioSpeed(spd)}
                        className={`px-2.5 py-1 rounded-full transition-transform hover:scale-105 tabular-nums ${
                          audioSpeed === spd
                            ? 'bg-white text-black font-medium'
                            : 'liquid-glass text-white/70'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Architectural Metadata Summary */}
              <div className="text-xs text-white/70 space-y-1.5">
                <div className="flex items-start gap-2">
                  <Compass className="w-3.5 h-3.5 text-white/50 mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-white">{t.detailArchitecture}</strong>{' '}
                    {content.architecture}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-white/50 shrink-0" />
                  <span>
                    <strong className="text-white">{t.detailCoordinates}</strong>{' '}
                    <span className="tabular-nums">
                      {landmark.coordinates.lat.toFixed(4)}° N, {landmark.coordinates.lng.toFixed(4)}° E
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`rounded-full px-4 py-1.5 text-xs transition-transform hover:scale-105 ${
                activeTab === 'overview'
                  ? 'bg-white text-black font-medium'
                  : 'liquid-glass text-white/80'
              }`}
            >
              {t.detailDocumentary}
            </button>

            <button
              onClick={() => {
                setActiveTab('research');
                if (!researchData) handlePerformResearch();
              }}
              className={`rounded-full px-4 py-1.5 text-xs flex items-center gap-1.5 transition-transform hover:scale-105 ${
                activeTab === 'research'
                  ? 'bg-white text-black font-medium'
                  : 'liquid-glass text-white/80'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t.detailResearchTitle}</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`rounded-full px-4 py-1.5 text-xs flex items-center gap-1.5 transition-transform hover:scale-105 ${
                activeTab === 'chat'
                  ? 'bg-white text-black font-medium'
                  : 'liquid-glass text-white/80'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.detailAskHistorian}</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('itinerary');
                if (!itineraryData) handleGenerateItinerary();
              }}
              className={`rounded-full px-4 py-1.5 text-xs flex items-center gap-1.5 transition-transform hover:scale-105 ${
                activeTab === 'itinerary'
                  ? 'bg-white text-black font-medium'
                  : 'liquid-glass text-white/80'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{t.detailItineraryTitle}</span>
            </button>
          </div>

          {/* TAB 1: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="liquid-glass rounded-3xl p-5 space-y-3">
                <h4 className="text-xs uppercase tracking-widest text-white/50">
                  {t.detailHistoricOverview}
                </h4>
                <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                  {content.documentaryNarrative}
                </p>
              </div>

              <div className="liquid-glass rounded-3xl p-5 space-y-3">
                <h4 className="text-xs uppercase tracking-widest text-white/50 flex items-center gap-2">
                  <Info className="w-3.5 h-3.5 text-white/70" />
                  <span>{t.detailCuratorNotes}</span>
                </h4>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{content.curatorNotes}</p>
                <ul className="space-y-2 text-xs sm:text-sm text-white/75 pt-2">
                  {content.interestingFacts.map((fact, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-white font-bold shrink-0">·</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs uppercase tracking-widest text-white/50">
                  {t.detailNearbyAttractions}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {content.nearbyAttractions.map((att, idx) => (
                    <div key={idx} className="liquid-glass rounded-2xl p-3.5 space-y-1">
                      <span className="text-xs font-medium text-white block">{att.name}</span>
                      <div className="text-[11px] text-white/50 flex items-center justify-between gap-2">
                        <span className="truncate">{att.type}</span>
                        <span className="text-white/80 shrink-0">{att.distance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Live Grounded Research */}
          {activeTab === 'research' && (
            <div className="space-y-4">
              <div className="liquid-glass rounded-3xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-medium text-white">{t.detailResearchTitle}</h4>
                  <p className="text-[11px] text-white/60">{t.detailResearchSubtitle}</p>
                </div>
                <button
                  onClick={handlePerformResearch}
                  disabled={isResearching}
                  className="liquid-glass-strong rounded-full px-4 py-2 text-xs font-medium text-white hover:scale-105 transition-transform disabled:opacity-50 shrink-0"
                >
                  {isResearching ? t.detailResearching : t.detailResearchAction}
                </button>
              </div>

              {isResearching && (
                <div className="liquid-glass rounded-3xl py-10 text-center text-xs text-white/70">
                  {t.detailResearching}
                </div>
              )}

              {researchData && !isResearching && (
                <div className="space-y-4">
                  <div className="liquid-glass rounded-3xl p-5 text-xs sm:text-sm text-white/85 leading-relaxed whitespace-pre-line">
                    {researchData.narrative}
                  </div>

                  {researchData.citations.length > 0 && (
                    <div className="space-y-2">
                      <h5 className="text-xs uppercase tracking-widest text-white/50">{t.detailSources}</h5>
                      <div className="flex flex-wrap gap-2">
                        {researchData.citations.map((cite, index) => (
                          <a
                            key={index}
                            href={cite.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="liquid-glass rounded-full px-3.5 py-1.5 text-xs text-white/80 hover:text-white flex items-center gap-1.5 hover:scale-105 transition-transform"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate max-w-[200px]">{cite.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: AI Historian Chat */}
          {activeTab === 'chat' && (
            <div className="space-y-4">
              <div className="liquid-glass rounded-3xl min-h-[220px] max-h-[320px] overflow-y-auto space-y-3 p-4">
                {chatMessages.length === 0 ? (
                  <div className="text-center py-8 text-xs text-white/60 space-y-1.5">
                    <BookOpen className="w-6 h-6 mx-auto text-white/50" />
                    <p className="font-medium text-white">{t.detailAskHistorian}</p>
                    <p className="text-[11px]">{t.detailAskPlaceholder}</p>
                  </div>
                ) : (
                  chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-white text-black font-medium'
                            : 'liquid-glass text-white/85'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))
                )}
                {isChatSending && (
                  <div className="liquid-glass inline-block px-4 py-2 rounded-2xl text-xs text-white/60">
                    {t.detailResearching}
                  </div>
                )}
              </div>

              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t.detailAskPlaceholder}
                  className="liquid-glass flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-full bg-white/[0.04] text-white placeholder-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isChatSending}
                  className="liquid-glass-strong rounded-full px-5 py-2.5 text-white text-xs font-medium flex items-center gap-1.5 hover:scale-105 transition-transform disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.detailAskSubmit}</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: Travel Itinerary */}
          {activeTab === 'itinerary' && (
            <div className="space-y-4">
              <div className="liquid-glass rounded-3xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-medium text-white">{t.detailItineraryTitle}</h4>
                  <p className="text-[11px] text-white/60">{content.location}</p>
                </div>
                <button
                  onClick={handleGenerateItinerary}
                  disabled={isGeneratingItinerary}
                  className="liquid-glass-strong rounded-full px-4 py-2 text-xs font-medium text-white hover:scale-105 transition-transform disabled:opacity-50 shrink-0"
                >
                  {isGeneratingItinerary ? t.detailResearching : t.detailItineraryAction}
                </button>
              </div>

              {isGeneratingItinerary && (
                <div className="liquid-glass rounded-3xl py-10 text-center text-xs text-white/70">
                  {t.detailResearching}
                </div>
              )}

              {itineraryData && !isGeneratingItinerary && (
                <div className="space-y-4">
                  <div className="liquid-glass rounded-3xl p-5 space-y-1.5">
                    <h5 className="font-serif italic text-base text-white">{itineraryData.title}</h5>
                    <p className="text-xs text-white/75 leading-relaxed">{itineraryData.summary}</p>
                  </div>

                  <div className="space-y-2.5">
                    {itineraryData.schedule?.map((item: any, idx: number) => (
                      <div key={idx} className="liquid-glass rounded-2xl p-4 space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-medium text-white">
                          <span className="flex items-center gap-1.5 text-white/60">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{item.time}</span>
                          </span>
                          <span>{item.activity}</span>
                        </div>
                        <p className="text-xs text-white/75">{item.highlights}</p>
                        {item.navigationTip && (
                          <div className="text-[11px] text-white/60 pt-1">· {item.navigationTip}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
