import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Camera, Upload, X, Volume2, RefreshCw, ExternalLink, Compass, Calendar, MapPin } from 'lucide-react';

interface PhotoScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayAudio: (text: string, title: string) => void;
}

interface Citation {
  title: string;
  url: string;
}

interface AnalysisResult {
  identifiedName: string;
  canonicalEnglishName?: string;
  originalName?: string;
  period?: string;
  location?: string;
  architecturalStyle?: string;
  confidenceScore?: string;
  historicalContext: string;
  architecturalAnalysis: string;
  audioSummary: string;
  verifiedFactNote?: string;
  citations?: Citation[];
}

const MAX_IMAGE_DIM = 1600;

async function prepareImageForAnalysis(file: File): Promise<{ base64: string; mimeType: string }> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });

  const supportedDirect = ['image/jpeg', 'image/png', 'image/webp'];
  const isSmallSupported = supportedDirect.includes(file.type) && file.size <= 1.8 * 1024 * 1024;
  if (isSmallSupported) {
    return { base64: rawDataUrl, mimeType: file.type };
  }

  // Normalize large or non-standard images cleanly to JPEG via canvas
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Canvas image decode failed'));
      el.src = rawDataUrl;
    });

    let { width, height } = img;
    if (width > MAX_IMAGE_DIM || height > MAX_IMAGE_DIM) {
      const ratio = Math.min(MAX_IMAGE_DIM / width, MAX_IMAGE_DIM / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return { base64: rawDataUrl, mimeType: file.type || 'image/jpeg' };

    ctx.drawImage(img, 0, 0, width, height);
    const normalizedDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    return { base64: normalizedDataUrl, mimeType: 'image/jpeg' };
  } catch {
    return { base64: rawDataUrl, mimeType: file.type || 'image/jpeg' };
  }
}

export const PhotoScannerModal: React.FC<PhotoScannerModalProps> = ({
  isOpen,
  onClose,
  onPlayAudio,
}) => {
  const { language, t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const samplePhotos = [
    { name: 'Persepolis', path: '/src/assets/images/hero_persepolis_ruins_1794328638466.jpg' },
    { name: 'Hagia Sophia', path: '/src/assets/images/landmark_hagia_sophia_1794328639317.jpg' },
    { name: 'Petra', path: '/src/assets/images/landmark_petra_treasury_1794328639400.jpg' },
    { name: 'Forbidden City', path: '/src/assets/images/landmark_forbidden_city_1794328640209.jpg' },
    { name: 'Saint Basil', path: '/src/assets/images/landmark_saint_basil_1794328640357.jpg' },
  ];

  const handleSelectSample = async (samplePath: string) => {
    try {
      setIsAnalyzing(true);
      setErrorMsg(null);
      setResult(null);
      setPreviewImage(samplePath);

      const response = await fetch(samplePath);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        await sendToAnalysis(base64data, blob.type || 'image/jpeg');
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      console.error('Sample pick error:', err);
      setIsAnalyzing(false);
      setErrorMsg(t.errorAnalysisFailed);
    }
  };

  const processSelectedFile = async (file: File) => {
    setErrorMsg(null);
    setResult(null);
    setIsAnalyzing(true);
    try {
      const prepared = await prepareImageForAnalysis(file);
      setPreviewImage(prepared.base64);
      await sendToAnalysis(prepared.base64, prepared.mimeType);
    } catch (err) {
      console.error('File processing error:', err);
      setIsAnalyzing(false);
      setErrorMsg(t.errorAnalysisFailed);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processSelectedFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      processSelectedFile(file);
    }
  };

  const sendToAnalysis = async (base64String: string, mimeType: string) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64String,
          mimeType,
          language,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data?.errorCode === 'API_KEY_INVALID' || data?.errorCode === 'PERMISSION_DENIED') {
          setErrorMsg(t.errorApiKeyInvalid);
        } else if (data?.errorCode === 'RESOURCE_EXHAUSTED') {
          setErrorMsg(t.errorQuotaExceeded);
        } else {
          setErrorMsg(t.errorAnalysisFailed);
        }
        return;
      }

      if (!data?.identifiedName) {
        setErrorMsg(t.errorAnalysisFailed);
        return;
      }

      setResult(data);
    } catch (err) {
      console.error('Image analysis error:', err);
      setErrorMsg(t.errorAnalysisFailed);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setPreviewImage(null);
    setResult(null);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="liquid-glass-strong w-full max-w-2xl rounded-[2rem] flex flex-col overflow-hidden max-h-[90vh] text-white">
        
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Camera className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-medium text-white">
              {t.scannerTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="liquid-glass w-9 h-9 rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          {!previewImage ? (
            <div className="space-y-6">
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`liquid-glass rounded-3xl p-8 text-center cursor-pointer hover:scale-[1.01] transition-transform space-y-3 ${
                  isDragging ? 'bg-white/10 scale-[1.01]' : ''
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center mx-auto">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.scannerDropPrompt}</p>
                  <p className="text-xs text-white/50 mt-1">{t.scannerSubtitle}</p>
                </div>
                <button
                  type="button"
                  className="liquid-glass-strong rounded-full px-5 py-2 text-xs font-medium text-white hover:scale-105 transition-transform"
                >
                  {t.scannerUploadButton}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {samplePhotos.map((s, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSelectSample(s.path)}
                    className="liquid-glass group cursor-pointer rounded-2xl overflow-hidden text-center hover:scale-105 transition-transform"
                  >
                    <img
                      src={s.path}
                      alt={s.name}
                      className="w-full h-16 object-cover grayscale"
                    />
                    <span className="text-[11px] py-1.5 px-1 font-medium block truncate text-white/80">
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="relative liquid-glass rounded-3xl p-2 bg-black/50 max-h-56 overflow-hidden flex items-center justify-center">
                <img
                  src={previewImage}
                  alt="Scanned preview"
                  className="max-h-52 rounded-2xl object-contain"
                />
                <button
                  onClick={handleReset}
                  className="liquid-glass-strong rounded-full px-3 py-1.5 text-xs text-white absolute top-3 right-3 flex items-center gap-1.5 hover:scale-105 transition-transform"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.scannerRetake}</span>
                </button>
              </div>

              {isAnalyzing && (
                <div className="liquid-glass rounded-3xl py-8 text-center text-xs text-white/70">
                  {t.scannerAnalyzing}
                </div>
              )}

              {errorMsg && !isAnalyzing && (
                <div className="liquid-glass rounded-2xl p-4 text-xs text-white/90 flex items-center justify-between gap-3">
                  <span>{errorMsg}</span>
                  <button
                    onClick={handleReset}
                    className="liquid-glass-strong rounded-full px-3 py-1 text-[11px] text-white hover:scale-105 transition-transform shrink-0"
                  >
                    {t.scannerRetake}
                  </button>
                </div>
              )}

              {result && !isAnalyzing && (
                <div className="liquid-glass rounded-3xl p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[11px] uppercase tracking-widest text-white/50 block">
                        {t.scannerResultTitle}
                      </span>
                      <h4 className="text-xl text-white">
                        <em className="font-serif italic">{result.identifiedName}</em>
                      </h4>
                      {result.originalName && result.originalName !== result.identifiedName && (
                        <p className="text-xs text-white/50">{result.originalName}</p>
                      )}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-white/65">
                        {result.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-white/50" />
                            <span>{result.location}</span>
                          </span>
                        )}
                        {result.period && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-white/50" />
                            <span>{result.period}</span>
                          </span>
                        )}
                        {result.architecturalStyle && (
                          <span className="inline-flex items-center gap-1">
                            <Compass className="w-3.5 h-3.5 text-white/50" />
                            <span>{result.architecturalStyle}</span>
                          </span>
                        )}
                      </div>
                    </div>
                    {result.confidenceScore && (
                      <span className="liquid-glass rounded-full px-3 py-1 text-xs text-white tabular-nums shrink-0">
                        {result.confidenceScore}
                      </span>
                    )}
                  </div>

                  {result.audioSummary && (
                    <div className="liquid-glass rounded-2xl p-3.5 flex items-center justify-between gap-3">
                      <p className="text-xs text-white/75 line-clamp-2">{result.audioSummary}</p>
                      <button
                        onClick={() => onPlayAudio(result.audioSummary, result.identifiedName)}
                        className="liquid-glass-strong rounded-full px-3.5 py-1.5 text-white text-xs font-medium flex items-center gap-1.5 hover:scale-105 transition-transform shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{t.scannerListenResult}</span>
                      </button>
                    </div>
                  )}

                  <div className="space-y-3 text-xs sm:text-sm text-white/80">
                    <div>
                      <strong className="text-white block mb-1">{t.scannerDescription}</strong>
                      <p className="leading-relaxed">{result.architecturalAnalysis}</p>
                    </div>
                    <div>
                      <strong className="text-white block mb-1">{t.scannerHistoricalContext}</strong>
                      <p className="leading-relaxed">{result.historicalContext}</p>
                    </div>
                    {result.verifiedFactNote && (
                      <div className="liquid-glass rounded-2xl p-3.5 text-xs text-white/80 leading-relaxed">
                        {result.verifiedFactNote}
                      </div>
                    )}
                  </div>

                  {result.citations && result.citations.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <span className="text-[11px] uppercase tracking-widest text-white/50 block">
                        {t.detailSources}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {result.citations.map((cite, idx) => (
                          <a
                            key={idx}
                            href={cite.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/80 hover:text-white inline-flex items-center gap-1.5 hover:scale-105 transition-transform"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate max-w-[180px]">{cite.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
