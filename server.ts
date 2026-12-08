import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Allow large payloads for high-resolution photo uploads
app.use(express.json({ limit: '25mb' }));

// Server-side initialization of Gemini client with User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta client for TTS (speechMetadata and speechConfig require v1beta on SDK 3.0+)
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Map language code to pronunciation guidance
function getPronunciationInstruction(lang: string): string {
  switch (lang) {
    case 'fa':
      return 'Persian (Farsi). Pronounce naturally with authentic Persian intonation, dignified documentary cadence, and accurate articulation of historical names.';
    case 'ar':
      return 'Modern Standard Arabic (الفصحى). Pronounce with eloquent Arabic phonology, natural rhythm, and clear classical enunciation.';
    case 'tr':
      return 'Istanbul Turkish (İstanbul Türkçesi). Pronounce with authentic native Turkish rhythm, smooth vowel harmony, and expressive inflection.';
    case 'zh':
      return 'Standard Simplified Chinese (Putonghua / 普通话). Pronounce with accurate tones, crisp consonants, and authentic native pacing.';
    case 'ru':
      return 'Native Russian. Pronounce with rich, expressive Russian phonetics, appropriate stress, and narrative depth.';
    case 'en':
    default:
      return 'Cultured, engaging documentary storytelling in clear international English.';
  }
}

// 1. Endpoint: Natural Speech Generation via gemini-3.8-flash-tts
app.post('/api/tts', async (req: Request, res: Response) => {
  try {
    const { text, language = 'en' } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid text parameter' });
    }

    const trimmed = text.slice(0, 800); // Optimal speech clip segment
    const pronunciationStyle = getPronunciationInstruction(language);

    // Pick voice appropriate for dialect
    const voiceName = (language === 'fa' || language === 'ar' || language === 'tr') ? 'Kore' : 'Zephyr';

    const response = await ttsAi.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: trimmed,
              speechMetadata: {
                style: `Natural museum narrator in ${pronunciationStyle}`,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(502).json({ error: 'No audio data returned from model', fallback: true });
    }

    return res.json({
      audioData: base64Audio,
      mimeType: 'audio/wav',
      language,
    });
  } catch (error: any) {
    console.error('Error generating TTS:', error?.message || error);
    return res.status(500).json({
      error: error?.message || 'TTS generation error',
      fallback: true,
    });
  }
});

// Helper: extract clean API error status & code from @google/genai errors
function parseGeminiError(error: any): { status: number; code: string; message: string } {
  const rawMessage = typeof error?.message === 'string' ? error.message : String(error || 'Unknown error');
  let status = Number(error?.status || error?.code) || 500;
  let code = 'GEMINI_ERROR';
  let message = rawMessage;

  // Try parsing JSON embedded in SDK error message
  try {
    const jsonStart = rawMessage.indexOf('{');
    if (jsonStart !== -1) {
      const parsed = JSON.parse(rawMessage.slice(jsonStart));
      const inner = parsed?.error || parsed;
      if (inner?.code) status = Number(inner.code) || status;
      if (inner?.message) message = inner.message;
      const reason = inner?.details?.find?.((d: any) => d?.reason)?.reason;
      if (reason) code = reason;
      else if (inner?.status) code = inner.status;
    }
  } catch {
    // Keep rawMessage
  }

  if (/API_KEY_INVALID|API key not valid/i.test(rawMessage)) {
    status = 400;
    code = 'API_KEY_INVALID';
  } else if (/PERMISSION_DENIED/i.test(rawMessage) || status === 403) {
    status = 403;
    code = 'PERMISSION_DENIED';
  } else if (/RESOURCE_EXHAUSTED|quota|429/i.test(rawMessage) || status === 429) {
    status = 429;
    code = 'RESOURCE_EXHAUSTED';
  } else if (/NOT_FOUND/i.test(rawMessage) || status === 404) {
    status = 404;
    code = 'NOT_FOUND';
  }

  if (status < 400 || status > 599) status = 500;
  return { status, code, message };
}

// Helper: parse JSON from model output cleanly even if wrapped in markdown fences
function parseModelJson<T = any>(rawText: string): T {
  const trimmed = (rawText || '').trim();
  const stripped = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(stripped);
  } catch {
    const match = stripped.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
    throw new Error('Invalid JSON returned from model');
  }
}

// Optional secondary AI gateway: Experiential Labs (OpenAI-compatible) via server-side EXPLABS_API_KEY
function getExpLabsConfig(): { apiKey: string; baseUrl: string } | null {
  const apiKey = (process.env.EXPLABS_API_KEY || process.env.EXP_GATEWAY_KEY || '').trim();
  if (!apiKey) return null;

  let baseUrl = (process.env.EXPLABS_BASE_URL || 'https://api.experientiallabs.ai/v1').trim().replace(/\/+$/, '');
  try {
    const parsedUrl = new URL(baseUrl);
    if (parsedUrl.protocol !== 'https:') {
      baseUrl = 'https://api.experientiallabs.ai/v1';
    }
  } catch {
    baseUrl = 'https://api.experientiallabs.ai/v1';
  }
  return { apiKey, baseUrl };
}

let cachedExpLabsModels: { fetchedAt: number; ids: string[] } = { fetchedAt: 0, ids: [] };

async function getExpLabsCandidateModels(requireVision: boolean): Promise<string[]> {
  const cfg = getExpLabsConfig();
  if (!cfg) return [];

  const envOverride = requireVision ? process.env.EXPLABS_VISION_MODEL : process.env.EXPLABS_TEXT_MODEL;
  if (envOverride?.trim()) return [envOverride.trim()];

  const now = Date.now();
  if (now - cachedExpLabsModels.fetchedAt > 10 * 60 * 1000 || cachedExpLabsModels.ids.length === 0) {
    try {
      const res = await fetch(`${cfg.baseUrl}/models`, {
        headers: { Authorization: `Bearer ${cfg.apiKey}` },
      });
      if (res.ok) {
        const json = await res.json();
        const ids = Array.isArray(json?.data)
          ? json.data.map((m: any) => String(m?.id || '')).filter(Boolean)
          : [];
        if (ids.length > 0) {
          cachedExpLabsModels = { fetchedAt: now, ids };
        }
      }
    } catch {
      // Fall back to curated defaults below
    }
  }

  const catalog = cachedExpLabsModels.ids;
  if (catalog.length > 0) {
    const preferredOrder = requireVision
      ? [/gemini.*flash/i, /gpt-4o/i, /claude-3/i, /vision/i, /vl/i, /gemini/i, /gpt-4/i]
      : [/gemini.*flash/i, /gpt-4o-mini/i, /gpt-4o/i, /claude/i, /llama/i, /gemini/i];

    const ranked: string[] = [];
    for (const pattern of preferredOrder) {
      for (const id of catalog) {
        if (pattern.test(id) && !ranked.includes(id)) ranked.push(id);
      }
    }
    for (const id of catalog) {
      if (!ranked.includes(id)) ranked.push(id);
    }
    return ranked.slice(0, 3);
  }

  return requireVision
    ? ['gpt-4o', 'gpt-4o-mini', 'gemini-2.5-flash']
    : ['gpt-4o-mini', 'gpt-4o', 'gemini-2.5-flash'];
}

async function callExpLabsChat(options: {
  messages: any[];
  requireVision?: boolean;
  jsonMode?: boolean;
}): Promise<string> {
  const cfg = getExpLabsConfig();
  if (!cfg) {
    throw new Error('Experiential Labs gateway is not configured');
  }

  const candidates = await getExpLabsCandidateModels(Boolean(options.requireVision));
  let lastErr: any = null;

  for (const model of candidates) {
    try {
      const body: any = {
        model,
        messages: options.messages,
      };
      if (options.jsonMode) {
        body.response_format = { type: 'json_object' };
      }

      const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cfg.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        lastErr = new Error(data?.error?.message || `Experiential Labs error ${res.status}`);
        continue;
      }

      const content = data?.choices?.[0]?.message?.content;
      if (typeof content === 'string' && content.trim()) {
        return content.trim();
      }
      if (Array.isArray(content)) {
        const joined = content.map((part: any) => part?.text || '').join('').trim();
        if (joined) return joined;
      }
    } catch (err) {
      lastErr = err;
    }
  }

  throw lastErr || new Error('Experiential Labs request failed');
}

// 2. Endpoint: Grounded Historical Research with Google Search via gemini-4-hydrogen (+ Experiential Labs fallback)
app.post('/api/search-grounded-landmark', async (req: Request, res: Response) => {
  const { landmarkName, originalName, language = 'en' } = req.body;
  if (!landmarkName || typeof landmarkName !== 'string') {
    return res.status(400).json({ error: 'Missing landmarkName' });
  }

  const languageNames: Record<string, string> = {
    fa: 'Persian (Farsi / فارسی)',
    en: 'English',
    ar: 'Arabic (العربية)',
    tr: 'Turkish (Türkçe)',
    zh: 'Simplified Chinese (简体中文)',
    ru: 'Russian (Русский)',
  };
  const safeLang = languageNames[language] ? language : 'en';
  const targetLangName = languageNames[safeLang];

  const prompt = `Research verified historical facts, recent archaeological discoveries, architectural provenance, and accurate dates for the landmark "${landmarkName.slice(0, 200)}" (also known as "${String(originalName || landmarkName).slice(0, 200)}").
Write a comprehensive, scholarly, yet captivating historical brief strictly in ${targetLangName}.
Requirements:
1. Research historical facts using reliable online sources.
2. Preserve original historical names, dynasties, and technical architectural terminology accurately. Do NOT translate proper nouns incorrectly.
3. Formulate the response strictly in ${targetLangName}. Never mix languages.
Include:
- Epoch and verified founding date
- Key architectural innovations
- Recent archaeological or conservation insights (2020-2026)
- 3 surprising verified historical facts`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const narrative = response.text || '';
    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const citations: { title: string; url: string }[] = [];

    for (const chunk of rawChunks as any[]) {
      if (chunk.web?.uri) {
        citations.push({
          title: chunk.web.title || chunk.web.uri,
          url: chunk.web.uri,
        });
      }
    }

    return res.json({
      narrative,
      citations,
      landmarkName,
      language: safeLang,
    });
  } catch (error: any) {
    console.warn('Primary Gemini search grounding failed, checking Experiential Labs fallback:', error?.message || error);
    if (getExpLabsConfig()) {
      try {
        const narrative = await callExpLabsChat({
          messages: [{ role: 'user', content: prompt }],
          requireVision: false,
        });
        return res.json({
          narrative,
          citations: [],
          landmarkName,
          language: safeLang,
          provider: 'experientiallabs',
        });
      } catch (expErr: any) {
        console.error('Experiential Labs search fallback failed:', expErr?.message || expErr);
      }
    }
    const parsedErr = parseGeminiError(error);
    return res.status(parsedErr.status).json({ error: parsedErr.message, errorCode: parsedErr.code });
  }
});

// 3. Endpoint: Visual Landmark Scanner using gemini-4-hydrogen (+ Google Search grounding enrichment)
app.post('/api/analyze-image', async (req: Request, res: Response) => {
  try {
    const { imageBase64, mimeType = 'image/jpeg', language = 'en' } = req.body;
    if (!imageBase64 || typeof imageBase64 !== 'string') {
      return res.status(400).json({ error: 'Missing imageBase64', errorCode: 'MISSING_IMAGE' });
    }

    let resolvedMimeType = typeof mimeType === 'string' && mimeType.startsWith('image/') ? mimeType : 'image/jpeg';
    let cleanBase64 = imageBase64.trim();
    const dataUrlMatch = cleanBase64.match(/^data:([^;]+);base64,(.+)$/i);
    if (dataUrlMatch) {
      if (dataUrlMatch[1]?.startsWith('image/')) {
        resolvedMimeType = dataUrlMatch[1];
      }
      cleanBase64 = dataUrlMatch[2].replace(/\s+/g, '');
    }

    const languageNames: Record<string, string> = {
      fa: 'Persian (فارسی)',
      en: 'English',
      ar: 'Arabic (العربية)',
      tr: 'Turkish (Türkçe)',
      zh: 'Simplified Chinese (简体中文)',
      ru: 'Russian (Русский)',
    };
    const targetLang = languageNames[language] || 'English';

    const systemInstruction = `You are a world-renowned architectural historian, geographer, and cultural heritage expert.
Your task is to accurately identify ANY famous landmark, monument, historic building, bridge, tower, mosque, cathedral, temple, palace, statue, square, skyline, or natural/cultural heritage site shown in the uploaded photo—including nighttime views, panoramic cityscapes, aerial shots, and partial views.
Carefully examine visual clues: structural silhouette, bridge pylons and cables, domes and minarets, façade geometry, lighting, coastline/strait/river surroundings, cityscape, and materials.
Return a structured JSON dossier strictly in ${targetLang} (never mix languages, except preserving accurate native proper names in originalName).
Provide verified, accurate historical dates, architects/builders, location, and architectural details.`;

    const userPrompt = `Identify and analyze the famous place, monument, or landmark in this photo in ${targetLang}.
Provide:
- identifiedName: Official well-known name of this landmark in ${targetLang}
- canonicalEnglishName: Exact well-known English name (for reference/verification)
- originalName: Original local/native name (e.g., Turkish, Persian, Arabic, Italian, etc.)
- period: Construction era / founding year / inauguration date (verified)
- location: City and Country
- architecturalStyle: Architectural or engineering style/type
- confidenceScore: Confidence percentage (e.g. "96%")
- historicalContext: Accurate, informative historical background, builder/engineer, and cultural significance strictly in ${targetLang}
- architecturalAnalysis: Specific visible features, engineering structure, materials, lighting/dimensions, and surrounding geography strictly in ${targetLang}
- audioSummary: A natural 2-3 sentence documentary narration script ready for voice playback strictly in ${targetLang}`;

    const parts = [
      {
        inlineData: {
          mimeType: resolvedMimeType,
          data: cleanBase64,
        },
      },
      { text: userPrompt },
    ];

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        identifiedName: { type: Type.STRING },
        canonicalEnglishName: { type: Type.STRING },
        originalName: { type: Type.STRING },
        period: { type: Type.STRING },
        location: { type: Type.STRING },
        architecturalStyle: { type: Type.STRING },
        confidenceScore: { type: Type.STRING },
        historicalContext: { type: Type.STRING },
        architecturalAnalysis: { type: Type.STRING },
        audioSummary: { type: Type.STRING },
      },
      required: [
        'identifiedName',
        'location',
        'historicalContext',
        'architecturalAnalysis',
        'audioSummary',
      ],
    };

    let resultText = '';
    let usedFallbackProvider = false;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema,
        },
      });
      resultText = response.text || '';
    } catch (primaryError: any) {
      const parsedPrimary = parseGeminiError(primaryError);
      console.warn('Primary gemini-4-hydrogen image analysis failed:', parsedPrimary.message);

      // Try secondary Gemini Flash-Lite if not an invalid key/permission issue
      let geminiFallbackSucceeded = false;
      if (parsedPrimary.code !== 'API_KEY_INVALID' && parsedPrimary.code !== 'PERMISSION_DENIED') {
        try {
          const fallbackResponse = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: { parts },
            config: {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema,
            },
          });
          resultText = fallbackResponse.text || '';
          geminiFallbackSucceeded = Boolean(resultText.trim());
        } catch (secondaryErr: any) {
          console.warn('Secondary Gemini model failed:', secondaryErr?.message || secondaryErr);
        }
      }

      // If Gemini is unavailable/rate-limited/key-limited, automatically fall back to Experiential Labs
      if (!geminiFallbackSucceeded && getExpLabsConfig()) {
        try {
          resultText = await callExpLabsChat({
            requireVision: true,
            jsonMode: true,
            messages: [
              {
                role: 'system',
                content: `${systemInstruction}\nReturn ONLY a valid JSON object matching the requested keys.`,
              },
              {
                role: 'user',
                content: [
                  { type: 'text', text: userPrompt },
                  {
                    type: 'image_url',
                    image_url: {
                      url: `data:${resolvedMimeType};base64,${cleanBase64}`,
                    },
                  },
                ],
              },
            ],
          });
          usedFallbackProvider = true;
        } catch (expErr: any) {
          console.error('Experiential Labs vision fallback failed:', expErr?.message || expErr);
          throw primaryError;
        }
      } else if (!geminiFallbackSucceeded) {
        throw primaryError;
      }
    }

    const parsed = parseModelJson<any>(resultText);
    if (!parsed?.identifiedName) {
      return res.status(422).json({
        error: 'Could not determine a specific landmark from this image.',
        errorCode: 'LANDMARK_UNIDENTIFIED',
      });
    }

    // Optional live Google Search grounding verification for accurate facts & citations
    let citations: { title: string; url: string }[] = [];
    let verifiedFactNote = '';
    if (!usedFallbackProvider) {
      try {
        const searchQueryName = parsed.canonicalEnglishName || parsed.identifiedName;
        const groundingRes = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Verify accurate historical facts, exact inauguration/construction year, key architects/engineers, dimensions, and significance of "${searchQueryName}" (${parsed.location || ''}). Summarize key verified facts concisely in 3 sentences strictly in ${targetLang}.`,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            tools: [{ googleSearch: {} }],
          },
        });
        verifiedFactNote = (groundingRes.text || '').trim();
        const rawChunks = groundingRes.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const seenUrls = new Set<string>();
        for (const chunk of rawChunks as any[]) {
          const uri = chunk.web?.uri;
          if (uri && !seenUrls.has(uri)) {
            seenUrls.add(uri);
            citations.push({
              title: chunk.web.title || uri,
              url: uri,
            });
          }
        }
      } catch (groundingErr: any) {
        console.warn('Optional grounding enrichment skipped:', groundingErr?.message || groundingErr);
      }
    }

    return res.json({
      ...parsed,
      verifiedFactNote: verifiedFactNote || undefined,
      citations: citations.slice(0, 5),
      provider: usedFallbackProvider ? 'experientiallabs' : 'gemini',
    });
  } catch (error: any) {
    console.error('Error analyzing landmark photo:', error?.message || error);
    const parsedErr = parseGeminiError(error);
    return res.status(parsedErr.status).json({
      error: parsedErr.message,
      errorCode: parsedErr.code,
    });
  }
});

// 4. Endpoint: Interactive AI Historian Chat in Selected Language
app.post('/api/historian-chat', async (req: Request, res: Response) => {
  const { landmarkName, message, language = 'en' } = req.body;
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Missing message parameter' });
  }

  const languageNames: Record<string, string> = {
    fa: 'Persian (فارسی)',
    en: 'English',
    ar: 'Arabic (العربية)',
    tr: 'Turkish (Türkçe)',
    zh: 'Simplified Chinese (简体中文)',
    ru: 'Russian (Русский)',
  };
  const safeLang = languageNames[language] ? language : 'en';
  const targetLang = languageNames[safeLang];

  const systemInstruction = `You are a distinguished historian, archaeologist, and museum scholar specializing in global cultural heritage, especially ${String(landmarkName || 'world monuments').slice(0, 200)}.
Answer the user's questions in depth, with authoritative dates, architectural clarity, and intellectual rigor.
CRITICAL MANDATE:
You MUST answer entirely and exclusively in ${targetLang}. Never switch languages mid-sentence.
Maintain an engaging, respectful, and erudite tone.`;

  const userQuery = `Landmark Context: ${String(landmarkName || 'world monuments').slice(0, 200)}\nUser Query: ${message.slice(0, 2000)}`;

  try {
    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      config: {
        systemInstruction,
      },
    });

    const response = await chat.sendMessage({
      message: userQuery,
    });

    return res.json({
      reply: response.text || '',
      language: safeLang,
    });
  } catch (error: any) {
    console.warn('Primary Gemini historian chat failed, trying Experiential Labs fallback:', error?.message || error);
    if (getExpLabsConfig()) {
      try {
        const reply = await callExpLabsChat({
          messages: [
            { role: 'system', content: systemInstruction },
            { role: 'user', content: userQuery },
          ],
        });
        return res.json({ reply, language: safeLang, provider: 'experientiallabs' });
      } catch (expErr: any) {
        console.error('Experiential Labs chat fallback failed:', expErr?.message || expErr);
      }
    }
    const parsedErr = parseGeminiError(error);
    return res.status(parsedErr.status).json({ error: parsedErr.message, errorCode: parsedErr.code });
  }
});

// 5. Endpoint: Curated Itinerary & Navigation Generator in Selected Language
app.post('/api/itinerary', async (req: Request, res: Response) => {
  const { landmarkName, days = 1, language = 'en' } = req.body;
  if (!landmarkName || typeof landmarkName !== 'string') {
    return res.status(400).json({ error: 'Missing landmarkName' });
  }

  const languageNames: Record<string, string> = {
    fa: 'Persian (فارسی)',
    en: 'English',
    ar: 'Arabic (العربية)',
    tr: 'Turkish (Türkçe)',
    zh: 'Simplified Chinese (简体中文)',
    ru: 'Russian (Русский)',
  };
  const safeLang = languageNames[language] ? language : 'en';
  const targetLang = languageNames[safeLang];
  const safeDays = Math.min(Math.max(Number(days) || 1, 1), 14);

  const prompt = `Create a curated historical travel itinerary and map navigation guide for visiting ${landmarkName.slice(0, 200)} over ${safeDays} day(s).
Strictly in ${targetLang}.
Return JSON containing:
- title: Evocative title
- summary: Cultural overview
- schedule: Array of time slots with { time, activity, highlights, navigationTip }
- practicalTips: Array of practical tips (clothing, tickets, best photography times)`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            schedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING },
                  activity: { type: Type.STRING },
                  highlights: { type: Type.STRING },
                  navigationTip: { type: Type.STRING },
                },
                required: ['time', 'activity', 'highlights'],
              },
            },
            practicalTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['title', 'summary', 'schedule', 'practicalTips'],
        },
      },
    });

    const parsed = parseModelJson(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.warn('Primary Gemini itinerary failed, trying Experiential Labs fallback:', error?.message || error);
    if (getExpLabsConfig()) {
      try {
        const text = await callExpLabsChat({
          jsonMode: true,
          messages: [
            { role: 'system', content: 'Return ONLY valid JSON.' },
            { role: 'user', content: prompt },
          ],
        });
        return res.json(parseModelJson(text));
      } catch (expErr: any) {
        console.error('Experiential Labs itinerary fallback failed:', expErr?.message || expErr);
      }
    }
    const parsedErr = parseGeminiError(error);
    return res.status(parsedErr.status).json({ error: parsedErr.message, errorCode: parsedErr.code });
  }
});

// 6. Bloom AI: Generative Botanical & Floral Design Blueprint
app.post('/api/bloom/design', async (req: Request, res: Response) => {
  try {
    const { prompt, style = 'Minimalist Monochrome Sculpture' } = req.body;
    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Missing floral design prompt' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Create an avant-garde botanical & floral architectural design specification for: "${prompt}" in style "${style}".
Return structured JSON with:
- title: Evocative sculptural piece name
- latinInspiration: Botanical species & genus inspiration
- petalCount: Optimal integer petal count (between 8 and 34)
- phyllotaxisAngle: Golden angle variation in degrees (between 130 and 145)
- structuralConcept: 2-3 sentence architectural description
- botanicalMaterials: Array of 4 floral & sculptural elements
- lightingNotes: Monochrome shadow & translucency guidance
- narrationScript: 2-sentence poetic audio guide script`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            latinInspiration: { type: Type.STRING },
            petalCount: { type: Type.INTEGER },
            phyllotaxisAngle: { type: Type.NUMBER },
            structuralConcept: { type: Type.STRING },
            botanicalMaterials: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            lightingNotes: { type: Type.STRING },
            narrationScript: { type: Type.STRING },
          },
          required: ['title', 'latinInspiration', 'petalCount', 'phyllotaxisAngle', 'structuralConcept', 'botanicalMaterials', 'lightingNotes', 'narrationScript'],
        },
      },
    });

    const parsed = parseModelJson(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Error generating Bloom design:', error?.message || error);
    return res.status(500).json({ error: error?.message || 'Bloom design generation failed' });
  }
});

// 7. Bloom AI: Plant & Floral Photo Morphology Analysis (gemini-4-hydrogen with fallback)
app.post('/api/bloom/analyze-plant', async (req: Request, res: Response) => {
  try {
    const { imageBase64, mimeType = 'image/jpeg' } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'Missing imageBase64' });
    }

    const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, '');

    const parts = [
      {
        inlineData: {
          mimeType,
          data: cleanBase64,
        },
      },
      {
        text: `Analyze this plant or floral specimen for an AI botanical & architectural design studio.
Return JSON with:
- commonName: Plant / flower common name
- scientificName: Botanical binomial name
- symmetryType: Radial, bilateral, or spiral phyllotaxis
- morphologyNotes: Detailed observation of petal curvature, venation, and structural geometry
- sculpturalApplication: How this specimen inspires 3D floral structures and translucent glass forms
- confidence: Match confidence percentage (e.g. "97%")
- audioSummary: Concise 2-sentence spoken narration`,
      },
    ];

    let resultText = '';
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              commonName: { type: Type.STRING },
              scientificName: { type: Type.STRING },
              symmetryType: { type: Type.STRING },
              morphologyNotes: { type: Type.STRING },
              sculpturalApplication: { type: Type.STRING },
              confidence: { type: Type.STRING },
              audioSummary: { type: Type.STRING },
            },
            required: ['commonName', 'scientificName', 'symmetryType', 'morphologyNotes', 'sculpturalApplication', 'audioSummary'],
          },
        },
      });
      resultText = response.text || '';
    } catch {
      const fallback = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: { parts },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              commonName: { type: Type.STRING },
              scientificName: { type: Type.STRING },
              symmetryType: { type: Type.STRING },
              morphologyNotes: { type: Type.STRING },
              sculpturalApplication: { type: Type.STRING },
              confidence: { type: Type.STRING },
              audioSummary: { type: Type.STRING },
            },
            required: ['commonName', 'scientificName', 'symmetryType', 'morphologyNotes', 'sculpturalApplication', 'audioSummary'],
          },
        },
      });
      resultText = fallback.text || '';
    }

    return res.json(parseModelJson(resultText || '{}'));
  } catch (error: any) {
    console.error('Error analyzing plant photo:', error?.message || error);
    return res.status(500).json({ error: error?.message || 'Failed to analyze botanical specimen' });
  }
});

// 8. Bloom AI: Grounded Botanical Research using Google Search
app.post('/api/bloom/research', async (req: Request, res: Response) => {
  try {
    const { topic } = req.body;
    if (!topic) {
      return res.status(400).json({ error: 'Missing topic' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Research verified botanical morphology, biomimetic floral engineering, and architectural applications related to "${topic}". Provide a concise, poetic, scientifically accurate dossier in clean paragraphs.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const narrative = response.text || '';
    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const citations: { title: string; url: string }[] = [];

    for (const chunk of rawChunks as any[]) {
      if (chunk.web?.uri) {
        citations.push({
          title: chunk.web.title || chunk.web.uri,
          url: chunk.web.uri,
        });
      }
    }

    return res.json({ narrative, citations });
  } catch (error: any) {
    console.error('Error in botanical research:', error?.message || error);
    return res.status(500).json({ error: error?.message || 'Botanical research error' });
  }
});

// Vite middleware integration for full-stack dev and static serving for production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kronos Heritage listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
