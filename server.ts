import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '16kb' }));

// Dedicated v1beta client for Gemini 3.8 TTS
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const MAX_CACHE_ENTRIES = 120;
const ttsAudioCache = new Map<string, string>();

const TEACHER_STYLE =
  'warm, gentle, joyful kindergarten teacher speaking clearly to 5-year-olds';

async function synthesizeWithVoice(text: string, voice: string): Promise<string> {
  const interaction = await audioAi.interactions.create({
    model: 'gemini-3.8-flash-tts',
    input: [
      {
        type: 'text',
        text,
        annotations: [
          {
            type: 'speech_metadata',
            style: TEACHER_STYLE,
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [
        {
          language: 'en-US',
          voice,
        },
      ],
    },
    store: false,
  });

  const audioData = interaction.output_audio?.data;
  if (!audioData) {
    throw new Error('Empty audio payload from Gemini TTS');
  }
  return audioData;
}

app.post('/api/tts', async (req, res) => {
  try {
    const rawText = req.body?.text;
    if (typeof rawText !== 'string') {
      res.status(400).json({ error: 'Text must be a string.' });
      return;
    }

    const text = rawText.trim().slice(0, 320);
    if (!text) {
      res.status(400).json({ error: 'Text cannot be empty.' });
      return;
    }

    const cached = ttsAudioCache.get(text);
    if (cached) {
      res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured.' });
      return;
    }

    let audioBase64: string;
    try {
      audioBase64 = await synthesizeWithVoice(text, 'Sulafat');
    } catch {
      // Fallback to Kore prebuilt voice if Sulafat is unavailable
      audioBase64 = await synthesizeWithVoice(text, 'Kore');
    }

    if (ttsAudioCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = ttsAudioCache.keys().next().value;
      if (oldestKey !== undefined) {
        ttsAudioCache.delete(oldestKey);
      }
    }
    ttsAudioCache.set(text, audioBase64);

    res.json({ audioBase64, mimeType: 'audio/wav', cached: false });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to synthesize teacher audio';
    console.error('TTS error:', message);
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;
  const http = await import('http');
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        ...(hmrDisabled
          ? { hmr: false, ws: false }
          : { ws: { server: httpServer } }),
      } as Record<string, unknown>,
      appType: 'spa',
    });

    if (hmrDisabled) {
      app.get('/@vite/client', async (_req, res, next) => {
        try {
          const result = await vite.transformRequest('/@vite/client');
          if (!result) return next();
          const code = result.code
            .replace('await wsTransport.connect(handlers);', 'return;')
            .replace('await wsTransport.disconnect();', 'return;')
            .replace('wsTransport.send(data);', 'return;');
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.send(code);
        } catch (err) {
          next(err);
        }
      });
    }

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Join the Band! server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
