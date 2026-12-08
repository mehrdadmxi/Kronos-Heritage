import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES, LanguageCode } from '../types/i18n';
import { X, Check, Volume2, Sparkles } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const {
    language,
    setLanguage,
    t,
    firebaseSyncStatus,
    audioSpeed,
    setAudioSpeed,
  } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="liquid-glass-strong w-full max-w-lg rounded-[2rem] flex flex-col overflow-hidden text-white">
        
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-medium text-white">
              {t.settingsTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="liquid-glass w-9 h-9 rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
            aria-label={t.settingsClose}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Settings Body */}
        <div className="p-6 overflow-y-auto space-y-6 max-h-[75vh]">
          
          {/* Section 1: Language Switcher */}
          <div className="space-y-3">
            <div className="space-y-1">
              <h4 className="text-sm font-medium text-white">
                {t.settingsLanguageSection}
              </h4>
              <p className="text-xs text-white/60 leading-relaxed">
                {t.settingsLanguageDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(Object.keys(SUPPORTED_LANGUAGES) as LanguageCode[]).map((code) => {
                const item = SUPPORTED_LANGUAGES[code];
                const isSelected = language === code;
                return (
                  <button
                    key={code}
                    onClick={() => setLanguage(code)}
                    className={`flex items-center justify-between p-3 rounded-2xl transition-transform hover:scale-[1.02] ${
                      isSelected
                        ? 'liquid-glass-strong bg-white/10 text-white'
                        : 'liquid-glass text-white/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xl shrink-0">{item.flag}</span>
                      <div className="text-start min-w-0">
                        <div className="text-xs font-medium text-white truncate">{item.nativeName}</div>
                        <div className="text-[10px] text-white/50 truncate">
                          {item.englishName} ({item.direction.toUpperCase()})
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Audio Speed */}
          <div className="space-y-3">
            <div className="space-y-1">
              <h4 className="text-sm font-medium text-white flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-white/80" />
                <span>{t.settingsAudioSection}</span>
              </h4>
              <p className="text-xs text-white/60">
                {t.settingsAudioDesc}
              </p>
            </div>

            <div className="liquid-glass rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <span className="text-xs text-white/80">
                {t.settingsVoiceDialect}
              </span>
              <div className="flex items-center gap-1.5">
                {[0.8, 1.0, 1.25, 1.5].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => setAudioSpeed(spd)}
                    className={`px-2.5 py-1 text-xs rounded-full transition-transform hover:scale-105 ${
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

          {/* Section 3: Firebase Sync Status */}
          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-widest text-white/50 block">
              {t.settingsFirebaseSection}
            </span>
            <div className="liquid-glass rounded-2xl p-3.5 text-xs flex items-center justify-between gap-2">
              <span className="text-white/70">{t.settingsFirebaseStatus}</span>
              <span className="font-medium text-white">
                {firebaseSyncStatus.message}
              </span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/[0.02]">
          <button
            onClick={onClose}
            className="w-full bg-white text-black rounded-full py-2.5 px-4 text-xs font-medium hover:scale-[1.02] active:scale-95 transition-transform"
          >
            {t.settingsClose}
          </button>
        </div>

      </div>
    </div>
  );
};
