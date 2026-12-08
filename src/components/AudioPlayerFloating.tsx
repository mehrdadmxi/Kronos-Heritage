import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../types/i18n';
import { Volume2, Play, Pause, X } from 'lucide-react';

interface AudioPlayerFloatingProps {
  isPlaying: boolean;
  isPaused: boolean;
  title: string | null;
  onTogglePlayPause: () => void;
  onStop: () => void;
}

export const AudioPlayerFloating: React.FC<AudioPlayerFloatingProps> = ({
  isPlaying,
  isPaused,
  title,
  onTogglePlayPause,
  onStop,
}) => {
  const { language, audioSpeed, setAudioSpeed, t } = useLanguage();

  if (!title) return null;

  const meta = SUPPORTED_LANGUAGES[language];

  return (
    <aside
      aria-label="Audio narration controls"
      className="liquid-glass-strong fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-40 rounded-full px-4 py-2.5 flex items-center justify-between gap-3 text-white"
    >
      <div className="flex items-center gap-3 overflow-hidden">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
          <Volume2 className={`w-4 h-4 text-white ${isPlaying && !isPaused ? 'animate-pulse' : ''}`} />
        </div>

        <div className="overflow-hidden">
          <div className="text-xs font-medium truncate text-white">
            {title}
          </div>
          <div className="text-[10px] text-white/60 flex items-center gap-1.5 truncate">
            <span>{meta.nativeName}</span>
            <span>·</span>
            <span className="truncate">{meta.voiceInfo}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={() => {
            const nextSpeed = audioSpeed === 1.0 ? 1.25 : audioSpeed === 1.25 ? 1.5 : 1.0;
            setAudioSpeed(nextSpeed);
          }}
          className="liquid-glass px-2.5 py-1 text-[10px] font-medium rounded-full text-white/80 hover:scale-105 transition-transform tabular-nums"
          title={t.detailSpeed}
        >
          {audioSpeed}x
        </button>

        <button
          onClick={onTogglePlayPause}
          className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          {isPlaying && !isPaused ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          )}
        </button>

        <button
          onClick={onStop}
          className="w-8 h-8 rounded-full bg-white/10 text-white/80 hover:text-white flex items-center justify-center hover:scale-105 transition-transform"
          title={t.cardStopAudio}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
