import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { LanguageCode, Direction, SUPPORTED_LANGUAGES, TranslationDictionary } from '../types/i18n';
import { TRANSLATIONS } from '../translations';
import { persistUserLanguage, fetchUserLanguage, getFirebaseStatus } from '../services/firebase';

interface LanguageContextType {
  language: LanguageCode;
  direction: Direction;
  t: TranslationDictionary;
  setLanguage: (lang: LanguageCode) => Promise<void>;
  detectedLanguage: LanguageCode;
  isFirstLaunch: boolean;
  completeFirstLaunch: (chosenLang?: LanguageCode) => Promise<void>;
  firebaseSyncStatus: { isConnected: boolean; message: string };
  audioSpeed: number;
  setAudioSpeed: (speed: number) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Helper to detect device matching language
function detectDeviceLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return 'en';
  
  const rawLangs: string[] = [];
  if (navigator.languages && navigator.languages.length) {
    rawLangs.push(...navigator.languages);
  }
  if (navigator.language) {
    rawLangs.push(navigator.language);
  }

  for (const lang of rawLangs) {
    const l = lang.toLowerCase();
    if (l.startsWith('fa')) return 'fa';
    if (l.startsWith('ar')) return 'ar';
    if (l.startsWith('tr')) return 'tr';
    if (l.startsWith('zh')) return 'zh';
    if (l.startsWith('ru')) return 'ru';
    if (l.startsWith('en')) return 'en';
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [detectedLanguage] = useState<LanguageCode>(detectDeviceLanguage);
  const [language, setLangState] = useState<LanguageCode>('en');
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean>(false);
  const [firebaseSyncStatus, setFirebaseSyncStatus] = useState({ isConnected: false, message: 'Checking...' });
  const [audioSpeed, setAudioSpeedState] = useState<number>(1.0);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Apply layout direction and document language
  const applyHtmlAttributes = useCallback((lang: LanguageCode, currentTheme: 'light' | 'dark') => {
    const meta = SUPPORTED_LANGUAGES[lang];
    const isRtl = meta.direction === 'rtl';

    if (typeof document !== 'undefined') {
      const html = document.documentElement;
      html.setAttribute('lang', lang);
      html.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
      
      // Update body classes for language font styling
      if (currentTheme === 'dark') {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
    }
  }, []);

  // Initialize on mount: check saved preference or first launch
  useEffect(() => {
    let isMounted = true;

    async function init() {
      // Check saved theme
      const savedTheme = (localStorage.getItem('kronos_theme') as 'light' | 'dark') || 'light';
      setTheme(savedTheme);

      // Check saved speed
      const savedSpeed = parseFloat(localStorage.getItem('kronos_audio_speed') || '1.0');
      if (!isNaN(savedSpeed)) setAudioSpeedState(savedSpeed);

      // Check saved language
      const saved = await fetchUserLanguage();
      const hasCompletedOnboarding = localStorage.getItem('kronos_onboarding_completed') === 'true';

      if (isMounted) {
        if (saved?.language) {
          setLangState(saved.language);
          applyHtmlAttributes(saved.language, savedTheme);
          setIsFirstLaunch(!hasCompletedOnboarding);
        } else {
          // No language preference saved yet: first launch detected!
          const deviceLang = detectDeviceLanguage();
          setLangState(deviceLang);
          applyHtmlAttributes(deviceLang, savedTheme);
          setIsFirstLaunch(true);
        }

        // Check Firebase status
        const status = await getFirebaseStatus();
        setFirebaseSyncStatus(status);
      }
    }

    init();

    return () => {
      isMounted = false;
    };
  }, [applyHtmlAttributes]);

  // Set language function (immediate UI update and Firebase sync)
  const setLanguage = useCallback(async (newLang: LanguageCode) => {
    setLangState(newLang);
    applyHtmlAttributes(newLang, theme);

    // Save to Firebase & LocalStorage
    try {
      const res = await persistUserLanguage(newLang, { audioSpeed, theme });
      if (res.provider === 'firebase') {
        setFirebaseSyncStatus({ isConnected: true, message: 'Connected & Synced with Firebase' });
      }
    } catch (err) {
      console.error('Error saving language:', err);
    }
  }, [applyHtmlAttributes, audioSpeed, theme]);

  // Complete first launch
  const completeFirstLaunch = useCallback(async (chosenLang?: LanguageCode) => {
    const target = chosenLang || language;
    setIsFirstLaunch(false);
    localStorage.setItem('kronos_onboarding_completed', 'true');
    await setLanguage(target);
  }, [language, setLanguage]);

  // Audio speed change
  const setAudioSpeed = (speed: number) => {
    setAudioSpeedState(speed);
    localStorage.setItem('kronos_audio_speed', speed.toString());
  };

  // Theme toggle
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('kronos_theme', next);
    applyHtmlAttributes(language, next);
  };

  const direction = SUPPORTED_LANGUAGES[language]?.direction || 'ltr';
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider
      value={{
        language,
        direction,
        t,
        setLanguage,
        detectedLanguage,
        isFirstLaunch,
        completeFirstLaunch,
        firebaseSyncStatus,
        audioSpeed,
        setAudioSpeed,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
