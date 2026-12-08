export type LanguageCode = 'fa' | 'en' | 'ar' | 'tr' | 'zh' | 'ru';
export type Direction = 'rtl' | 'ltr';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  flag: string;
  direction: Direction;
  region: string;
  voiceInfo: string;
  fontClass: string;
}

export const SUPPORTED_LANGUAGES: Record<LanguageCode, LanguageMeta> = {
  fa: {
    code: 'fa',
    nativeName: 'فارسی',
    englishName: 'Persian',
    flag: '🇮🇷',
    direction: 'rtl',
    region: 'Iran',
    voiceInfo: 'تلفظ طبیعی فارسی',
    fontClass: 'font-[Vazirmatn]',
  },
  en: {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    flag: '🌐',
    direction: 'ltr',
    region: 'International',
    voiceInfo: 'Natural English Narration',
    fontClass: 'font-sans',
  },
  ar: {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    flag: '🇸🇦',
    direction: 'rtl',
    region: 'Arab World',
    voiceInfo: 'نطق الفصحى المعاصرة',
    fontClass: 'font-[Cairo]',
  },
  tr: {
    code: 'tr',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    flag: '🇹🇷',
    direction: 'ltr',
    region: 'Istanbul',
    voiceInfo: 'İstanbul Türkçesi Doğal Seslendirme',
    fontClass: 'font-sans',
  },
  zh: {
    code: 'zh',
    nativeName: '简体中文',
    englishName: 'Simplified Chinese',
    flag: '🇨🇳',
    direction: 'ltr',
    region: 'China',
    voiceInfo: '标准普通话母语发音',
    fontClass: 'font-serif',
  },
  ru: {
    code: 'ru',
    nativeName: 'Русский',
    englishName: 'Russian',
    flag: '🇷🇺',
    direction: 'ltr',
    region: 'Russian',
    voiceInfo: 'Естественное русское произношение',
    fontClass: 'font-sans',
  },
};

export interface TranslationDictionary {
  // Brand & Top Navigation
  brandName: string;
  brandTagline: string;
  navExplore: string;
  navCatalog: string;
  navScanner: string;
  navItinerary: string;
  navSettings: string;
  actionScanner: string;
  
  // First Launch Modal
  welcomeTitle: string;
  welcomeSubtitle: string;
  detectedPrompt: string;
  confirmLanguage: string;
  chooseAnother: string;
  selectLanguageTitle: string;
  
  // Hero & Operational Strip
  heroKicker: string;
  heroHeadline: string;
  heroDescription: string;
  heroSearchPlaceholder: string;
  searchAction: string;
  filterAll: string;
  filterAntiquity: string;
  filterMedieval: string;
  filterRenaissance: string;
  filterModern: string;
  
  // Operational Strip / Museum Bar
  catalogStatsMonuments: string;
  catalogStatsLanguages: string;
  catalogStatsAudio: string;
  catalogStatsVerified: string;
  
  // Landmark Cards & Details
  cardListenAudio: string;
  cardExploring: string;
  cardAudioPlaying: string;
  cardStopAudio: string;
  cardAccession: string;
  cardPeriod: string;
  cardLocation: string;
  cardSave: string;
  cardSaved: string;
  cardReadDoc: string;
  cardYearBuilt: string;
  
  // Landmark Detail View
  detailHistoricOverview: string;
  detailDocumentary: string;
  detailAudioNarration: string;
  detailAudioPlaying: string;
  detailAudioReady: string;
  detailSpeed: string;
  detailVoiceAccent: string;
  detailResearchTitle: string;
  detailResearchSubtitle: string;
  detailResearchAction: string;
  detailResearching: string;
  detailSources: string;
  detailNearbyAttractions: string;
  detailItineraryTitle: string;
  detailItineraryAction: string;
  detailCoordinates: string;
  detailArchitecture: string;
  detailCuratorNotes: string;
  detailAskHistorian: string;
  detailAskPlaceholder: string;
  detailAskSubmit: string;
  detailClose: string;
  
  // Photo Scanner
  scannerTitle: string;
  scannerSubtitle: string;
  scannerDropPrompt: string;
  scannerUploadButton: string;
  scannerAnalyzing: string;
  scannerResultTitle: string;
  scannerIdentifiedAs: string;
  scannerConfidence: string;
  scannerDescription: string;
  scannerHistoricalContext: string;
  scannerListenResult: string;
  scannerRetake: string;
  
  // Settings Modal
  settingsTitle: string;
  settingsLanguageSection: string;
  settingsLanguageDesc: string;
  settingsAudioSection: string;
  settingsAudioDesc: string;
  settingsVoiceDialect: string;
  settingsFirebaseSection: string;
  settingsFirebaseStatus: string;
  settingsFirebaseSynced: string;
  settingsFirebaseLocal: string;
  settingsThemeSection: string;
  settingsThemeLight: string;
  settingsThemeDark: string;
  settingsSaveSuccess: string;
  settingsClose: string;
  
  // Notifications & Errors
  errorAudioFailed: string;
  errorSearchFailed: string;
  errorAnalysisFailed: string;
  errorApiKeyInvalid: string;
  errorQuotaExceeded: string;
  successBookmarkAdded: string;
  successBookmarkRemoved: string;
  liveAudioStream: string;
  offlineFallbackNotice: string;

  // Split Hero & Liquid Glass UI
  menuLabel: string;
  heroSplitTop: string;
  heroSplitEmphasis: string;
  quoteLabel: string;
  quoteLead: string;
  quoteEmphasis: string;
  quoteAuthor: string;
  ecosystemTitle: string;
  ecosystemDesc: string;
  researchCardDesc: string;
  audioCardDesc: string;
  scannerCardTitle: string;
  scannerCardDesc: string;
  showingCount: string;
  noMatchTitle: string;
  noMatchDesc: string;
  resetFilters: string;
}
