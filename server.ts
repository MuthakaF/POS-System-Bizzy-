import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialization for Gemini AI client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Healthcheck endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    system: 'Bizzy Commerce Operating System (BCOS)',
    version: '2026.1.0',
    timestamp: new Date().toISOString(),
  });
});

// AI Assistant endpoint
app.post('/api/ai/assistant', async (req, res) => {
  try {
    const { prompt, context } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(200).json({
        text: 'AI Assistant is in fallback mode (GEMINI_API_KEY not configured). Recommendation: Maintain reorder points at 20% safety stock and verify cash drawer float at shift start.',
        isFallback: true,
      });
    }

    const systemInstruction = `You are Bizzy AI, the senior executive commerce co-pilot for Bizzy Commerce Operating System (BCOS).
Your task is to analyze enterprise business data, explain performance trends, detect anomalies (cash variance, stock discrepancies, return surges), suggest optimal purchase order quantities, and recommend operational optimizations.
Be professional, concise, actionable, clear, and trustworthy.
Context provided: ${JSON.stringify(context || {})}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt || 'Provide a daily operational executive summary.',
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      text: response.text || 'Analysis completed with no significant operational risk identified.',
      isFallback: false,
    });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      error: 'Failed to query AI Assistant.',
      details: error?.message || 'Unknown error',
    });
  }
});

// AI Executive Briefing endpoint
app.post('/api/ai/briefing', async (req, res) => {
  try {
    const { enterpriseName, category, salesTotal, transactionCount, lowStockItems, cashVariance } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        briefing: `Daily Executive Summary for ${enterpriseName || 'Business'}:\n- Total Sales: $${salesTotal || 0} across ${transactionCount || 0} transactions.\n- Inventory Status: ${lowStockItems?.length || 0} items near reorder point.\n- Shift Balance: Cash variance of $${cashVariance || 0}.\n- Recommended Action: Review supplier delivery schedules and lock cash drawer float.`,
      });
    }

    const prompt = `Generate a high-level, executive 3-bullet daily briefing for the store manager of "${enterpriseName}" (${category} sector).
Data metrics:
- Sales Today: $${salesTotal} (${transactionCount} sales)
- Low Stock Alerts: ${JSON.stringify(lowStockItems || [])}
- Cash Drawer Variance: $${cashVariance}

Format output as 3 clear bullet points:
1. Sales & Revenue Insight
2. Stock & Supply Chain Priority
3. Operational & Risk Guidance`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
    });

    res.json({
      briefing: response.text || 'Daily operations normal.',
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to generate briefing' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[BCOS] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
