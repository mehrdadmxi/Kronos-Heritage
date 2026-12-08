import React from 'react';
import { Landmark } from '../data/landmarks';
import { useLanguage } from '../context/LanguageContext';
import { Volume2, Bookmark, ArrowUpRight, Square } from 'lucide-react';

interface LandmarkCardProps {
  landmark: Landmark;
  onSelect: (landmark: Landmark) => void;
  onPlayAudio: (landmark: Landmark) => void;
  isPlayingAudio: boolean;
  onToggleSave: (id: string) => void;
  isSaved: boolean;
}

export const LandmarkCard: React.FC<LandmarkCardProps> = ({
  landmark,
  onSelect,
  onPlayAudio,
  isPlayingAudio,
  onToggleSave,
  isSaved,
}) => {
  const { language, t } = useLanguage();
  const content = landmark.localized[language] || landmark.localized.en;

  return (
    <article className="group liquid-glass rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:scale-[1.01] text-white">
      
      <div>
        {/* Visual Slot with Archival Accession Overlay */}
        <div
          onClick={() => onSelect(landmark)}
          className="relative aspect-4/3 w-full overflow-hidden bg-black/50 cursor-pointer"
        >
          <img
            src={landmark.imageUrl}
            alt={content.name}
            className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25" />

          {/* Accession Number & Built Year */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs text-white/90">
            <span className="liquid-glass rounded-full px-3 py-1 text-[10px] tracking-widest uppercase text-white/80">
              {landmark.accessionNumber}
            </span>
            <span className="text-[11px] tracking-wide text-white/80 tabular-nums">
              {landmark.yearBuilt}
            </span>
          </div>

          {/* Quick Audio Play Button */}
          <div className="absolute bottom-3.5 right-3.5 rtl:right-auto rtl:left-3.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlayAudio(landmark);
              }}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 ${
                isPlayingAudio
                  ? 'bg-white text-black animate-pulse'
                  : 'liquid-glass-strong text-white'
              }`}
              title={isPlayingAudio ? t.cardStopAudio : t.cardListenAudio}
              aria-label={isPlayingAudio ? t.cardStopAudio : t.cardListenAudio}
            >
              {isPlayingAudio ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 space-y-2.5">
          {/* Clean Unboxed Metadata */}
          <div className="flex items-center gap-2 text-xs text-white/50">
            <span className="truncate max-w-[150px]">{content.period}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[140px]">{content.location}</span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onSelect(landmark)}
            className="text-lg font-medium text-white group-hover:text-white/80 cursor-pointer transition-colors"
          >
            <em className="font-serif italic">{content.name}</em>
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-white/60 line-clamp-2 leading-relaxed">
            {content.shortDescription}
          </p>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 text-xs">
        <button
          onClick={() => onToggleSave(landmark.id)}
          className={`flex items-center gap-1.5 py-1.5 px-3 rounded-full transition-transform hover:scale-105 ${
            isSaved
              ? 'bg-white text-black font-medium'
              : 'liquid-glass text-white/70 hover:text-white'
          }`}
          title={isSaved ? t.cardSaved : t.cardSave}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          <span>{isSaved ? t.cardSaved : t.cardSave}</span>
        </button>

        <button
          onClick={() => onSelect(landmark)}
          className="liquid-glass rounded-full px-3.5 py-1.5 flex items-center gap-1.5 font-medium text-white/90 hover:text-white hover:scale-105 transition-transform"
        >
          <span>{t.cardReadDoc}</span>
          <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
        </button>
      </div>
    </article>
  );
};
