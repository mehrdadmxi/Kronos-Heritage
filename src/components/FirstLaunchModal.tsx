import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES, LanguageCode } from '../types/i18n';
import { Check, Sparkles, Volume2 } from 'lucide-react';

interface FirstLaunchModalProps {
  isOpen: boolean;
}

export const FirstLaunchModal: React.FC<FirstLaunchModalProps> = ({ isOpen }) => {
  const { language, setLanguage, detectedLanguage, completeFirstLaunch, t } = useLanguage();

  if (!isOpen) return null;

  const detectedMeta = SUPPORTED_LANGUAGES[detectedLanguage];

  const handleTestAudio = async (code: LanguageCode, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const sampleTexts: Record<LanguageCode, string> = {
        fa: 'درود، به میراث کرونوس خوش آمدید. تمدن‌های باستان در انتظار شمایند.',
        en: 'Welcome to Kronos Heritage. Discover the wonders of human history.',
        ar: 'مرحباً بكم في تراث كرونوس. استكشفوا روائع الحضارات القديمة.',
        tr: 'Kronos Heritage\'e hoş geldiniz. Kadim medeniyetlerin tarihine kulak verin.',
        zh: '欢迎来到克罗诺斯遗产，探寻人类文明的永恒瑰宝。',
        ru: 'Добро пожаловать в Наследие Кронос. Откройте величие древней истории.',
      };

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: sampleTexts[code], language: code }),
      });
      const data = await res.json();
      if (data.audioData) {
        const audio = new Audio(`data:audio/wav;base64,${data.audioData}`);
        audio.play();
        return;
      }
    } catch {
      if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(t.brandName);
        window.speechSynthesis.speak(u);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="liquid-glass-strong w-full max-w-xl rounded-[2rem] p-6 sm:p-8 space-y-6 text-white">
        
        {/* Header */}
        <div className="text-center space-y-2.5">
          <div className="liquid-glass inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs text-white/80">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>{t.welcomeTitle}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl text-white">
            <em className="font-serif italic text-white/90">{t.selectLanguageTitle}</em>
          </h2>
          <p className="text-xs sm:text-sm text-white/60 max-w-md mx-auto leading-relaxed">
            {t.welcomeSubtitle}
          </p>
        </div>

        {/* Device Language Detection Banner */}
        <div className="liquid-glass rounded-3xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-widest text-white/50 block">
              {t.detectedPrompt}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xl">{detectedMeta.flag}</span>
              <span className="text-sm font-medium text-white">
                {detectedMeta.nativeName} ({detectedMeta.englishName})
              </span>
              <span className="liquid-glass px-2 py-0.5 rounded-full text-[10px] text-white/70">
                {detectedMeta.direction.toUpperCase()}
              </span>
            </div>
          </div>
          <button
            onClick={() => completeFirstLaunch(detectedLanguage)}
            className="liquid-glass-strong rounded-full px-4 py-2 text-xs font-medium text-white hover:scale-105 active:scale-95 transition-transform shrink-0"
          >
            {t.confirmLanguage}
          </button>
        </div>

        {/* All 6 Languages Grid */}
        <div className="space-y-2.5">
          <div className="text-xs text-white/50 px-1">
            {t.chooseAnother}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(Object.keys(SUPPORTED_LANGUAGES) as LanguageCode[]).map((code) => {
              const item = SUPPORTED_LANGUAGES[code];
              const isSelected = language === code;
              return (
                <div
                  key={code}
                  onClick={() => setLanguage(code)}
                  className={`rounded-2xl p-3.5 cursor-pointer transition-transform hover:scale-[1.02] flex items-center justify-between ${
                    isSelected ? 'liquid-glass-strong bg-white/10' : 'liquid-glass'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-2xl shrink-0">{item.flag}</span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-white flex items-center gap-1.5 truncate">
                        <span>{item.nativeName}</span>
                        <span className="text-xs font-normal text-white/50">({item.englishName})</span>
                      </div>
                      <div className="text-[11px] text-white/50 flex items-center gap-1.5 truncate">
                        <span>{item.direction.toUpperCase()}</span>
                        <span>·</span>
                        <span className="truncate">{item.voiceInfo}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={(e) => handleTestAudio(code, e)}
                      title="Audio Preview"
                      className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:scale-105 transition-transform"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Confirm CTA */}
        <button
          onClick={() => completeFirstLaunch(language)}
          className="w-full bg-white text-black rounded-full py-3 px-4 text-sm font-medium hover:scale-[1.02] active:scale-95 transition-transform"
        >
          {t.confirmLanguage}
        </button>

      </div>
    </div>
  );
};
