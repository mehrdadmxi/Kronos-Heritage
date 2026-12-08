import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, Compass, BookOpen, Camera, Sparkles, Volume2, VolumeX, ArrowRight } from 'lucide-react';

interface KronosMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreCatalog: () => void;
  onOpenScanner: () => void;
  onOpenSettings: () => void;
  onOpenFeaturedResearch: () => void;
  isVideoMuted: boolean;
  onToggleVideoMute: () => void;
}

export const KronosMenuModal: React.FC<KronosMenuModalProps> = ({
  isOpen,
  onClose,
  onExploreCatalog,
  onOpenScanner,
  onOpenSettings,
  onOpenFeaturedResearch,
  isVideoMuted,
  onToggleVideoMute,
}) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  const items = [
    {
      title: t.navCatalog,
      desc: t.catalogStatsMonuments,
      icon: <BookOpen className="w-4 h-4 text-white" />,
      onClick: () => {
        onClose();
        onExploreCatalog();
      },
    },
    {
      title: t.actionScanner,
      desc: t.scannerCardDesc,
      icon: <Camera className="w-4 h-4 text-white" />,
      onClick: () => {
        onClose();
        onOpenScanner();
      },
    },
    {
      title: t.detailResearchAction,
      desc: t.researchCardDesc,
      icon: <Compass className="w-4 h-4 text-white" />,
      onClick: () => {
        onClose();
        onOpenFeaturedResearch();
      },
    },
    {
      title: t.navSettings,
      desc: t.ecosystemDesc,
      icon: <Sparkles className="w-4 h-4 text-white" />,
      onClick: () => {
        onClose();
        onOpenSettings();
      },
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="liquid-glass-strong w-full max-w-lg rounded-[2rem] p-6 sm:p-8 space-y-6 text-white">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt={t.brandName}
              className="w-8 h-8 rounded-full object-cover mix-blend-screen"
            />
            <span className="font-semibold text-xl tracking-tight text-white">{t.brandName}</span>
          </div>

          <button
            onClick={onClose}
            className="liquid-glass w-9 h-9 rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
            aria-label={t.detailClose}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={item.onClick}
              className="w-full liquid-glass rounded-2xl p-4 flex items-center justify-between gap-4 text-start hover:scale-[1.02] transition-transform"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">{item.title}</div>
                  <div className="text-xs text-white/60 truncate">{item.desc}</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/60 shrink-0 rtl:rotate-180" />
            </button>
          ))}
        </div>

        <div className="pt-2 flex items-center justify-between gap-4">
          <button
            onClick={onToggleVideoMute}
            className="liquid-glass rounded-full px-4 py-2 text-xs text-white/80 flex items-center gap-2 hover:scale-105 transition-transform"
          >
            {isVideoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isVideoMuted ? 'Video Muted' : 'Ambient Audio'}</span>
          </button>

          <span className="text-[11px] tracking-widest uppercase text-white/50">
            {t.quoteAuthor}
          </span>
        </div>

      </div>
    </div>
  );
};
