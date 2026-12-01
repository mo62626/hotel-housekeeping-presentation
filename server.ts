import 'dotenv/config';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const PORT = 3000;

const ALLOWED_SCENARIO_IMAGES: Record<string, string> = {
  'suite-audit': 'src/assets/images/hk_mistake_suite_ten_1796046916997.jpg',
  'bathroom-audit': 'src/assets/images/hk_mistake_bathroom_ten_1796046918601.jpg',
  'corridor-audit': 'src/assets/images/hk_mistake_corridor_ten_1796046918241.jpg',
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/inspect-mistake', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(200).json({
        source: 'fallback',
        missingKey: true,
        error: 'Gemini API key is not configured on the server (Settings > Secrets).',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      scenarioId?: unknown;
      xPercent?: unknown;
      yPercent?: unknown;
      question?: unknown;
    };

    const scenarioId =
      typeof body.scenarioId === 'string' && body.scenarioId in ALLOWED_SCENARIO_IMAGES
        ? body.scenarioId
        : 'suite-audit';
    const xPercent =
      typeof body.xPercent === 'number' && Number.isFinite(body.xPercent)
        ? Math.max(0, Math.min(100, Math.round(body.xPercent)))
        : 50;
    const yPercent =
      typeof body.yPercent === 'number' && Number.isFinite(body.yPercent)
        ? Math.max(0, Math.min(100, Math.round(body.yPercent)))
        : 50;
    const question =
      typeof body.question === 'string' ? body.question.trim().slice(0, 300) : '';

    try {
      const imageAbsPath = path.resolve(process.cwd(), ALLOWED_SCENARIO_IMAGES[scenarioId]);
      const imageBytes = await fs.readFile(imageAbsPath);
      const base64Image = imageBytes.toString('base64');

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await Promise.race([
        ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: 'image/jpeg',
                  data: base64Image,
                },
              },
              {
                text: [
                  `You are a 5-star hotel Executive Housekeeper inspecting a room audit photo.`,
                  `The user clicked coordinates (${xPercent}% from left, ${yPercent}% from top) on this image.`,
                  question
                    ? `User question: "${question}"`
                    : `Explain clearly what is located at (${xPercent}%, ${yPercent}%), why it is a housekeeping mistake (or if that spot is clean/compliant), and what exact corrective fix should be applied in the room.`,
                  `Set "status" to "mistake" whenever that spot/object has ANY cleanliness, safety, placement, or 5-star standard issue; set "status" to "compliant" ONLY if it already passes inspection.`,
                  `Respond with concise, practical English AND natural Egyptian/Hospitality Arabic.`,
                ].join('\n'),
              },
            ],
          },
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                objectName: { type: Type.STRING },
                objectNameAr: { type: Type.STRING },
                status: { type: Type.STRING, enum: ['mistake', 'compliant'] },
                whyEn: { type: Type.STRING },
                whyAr: { type: Type.STRING },
                fixEn: { type: Type.STRING },
                fixAr: { type: Type.STRING },
              },
              required: [
                'objectName',
                'objectNameAr',
                'status',
                'whyEn',
                'whyAr',
                'fixEn',
                'fixAr',
              ],
            },
          },
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Gemini inspection timeout')), 4500)
        ),
      ]);

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        objectName?: string;
        objectNameAr?: string;
        status?: string;
        whyEn?: string;
        whyAr?: string;
        fixEn?: string;
        fixAr?: string;
      };

      res.json({
        source: 'gemini',
        objectName: parsed.objectName ?? 'Inspected Spot',
        objectNameAr: parsed.objectNameAr ?? 'النقطة المفحوصة',
        status: parsed.status === 'mistake' ? 'mistake' : 'compliant',
        whyEn: parsed.whyEn ?? '',
        whyAr: parsed.whyAr ?? '',
        fixEn: parsed.fixEn ?? '',
        fixAr: parsed.fixAr ?? '',
      });
    } catch {
      res.status(200).json({
        source: 'fallback',
        error: 'Using built-in room audit inspection.',
      });
    }
  });

  app.post('/api/ask-assistant', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(200).json({
        source: 'fallback',
        missingKey: true,
        error: 'Using local hospitality knowledge base.',
      });
      return;
    }

    const body = (req.body ?? {}) as { question?: unknown; slideIndex?: unknown };
    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 400) : '';
    const slideIndex = typeof body.slideIndex === 'number' ? body.slideIndex : 0;

    if (!question) {
      res.status(400).json({ error: 'Question is required.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await Promise.race([
        ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `You are an Executive Housekeeping Director defending an academic hospitality research presentation (Slide ${slideIndex + 1} of 10, maintaining 95% daily cleanliness and 95% staff efficiency, OSHA, EPA Safer Choice, ISSA CIMS, Lockyer 2003, Zemke 2015, Krause 2005). Answer this audience/committee question directly in rigorous, non-robotic hospitality management prose in both English and clear Arabic:\nQuestion: "${question}"`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                topicEn: { type: Type.STRING },
                topicAr: { type: Type.STRING },
                answerEn: { type: Type.STRING },
                answerAr: { type: Type.STRING },
                citationTag: { type: Type.STRING },
              },
              required: ['topicEn', 'topicAr', 'answerEn', 'answerAr', 'citationTag'],
            },
          },
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Assistant timeout')), 4500)
        ),
      ]);
      const parsed = JSON.parse((response.text ?? '{}').trim()) as Record<string, string>;
      res.json({
        source: 'gemini',
        topicEn: parsed.topicEn ?? 'Housekeeping Defense',
        topicAr: parsed.topicAr ?? 'إجابة لجنة المناقشة',
        answerEn: parsed.answerEn ?? '',
        answerAr: parsed.answerAr ?? '',
        citationTag: parsed.citationTag ?? 'ISSA CIMS & Empirical Hospitality Research',
      });
    } catch {
      res.status(200).json({
        source: 'fallback',
        error: 'Using built-in bilingual hospitality engine.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Housekeeping Operations server listening on http://localhost:${PORT}`);
  });
}

void startServer();
