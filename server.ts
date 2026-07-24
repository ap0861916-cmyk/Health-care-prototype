import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client lazily or safely on server
  const getGeminiClient = () => {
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
  };

  // API Health Check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Executive Summary Endpoint
  app.post("/api/gemini/executive-summary", async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: "Gemini API Key is not configured. Please add GEMINI_API_KEY in Secrets."
        });
      }

      const { kpis, modelName, horizonDays, surgePercent, capacityThreshold } = req.body;

      const prompt = `You are a Senior Data Scientist & Policy Advisor for the U.S. Department of Health and Human Services (HHS) Unaccompanied Alien Children (UAC) Program.

Synthesize a concise, high-impact Executive Briefing for government decision-makers using the following real-time predictive forecast state:

- Selected Forecasting Model: ${modelName || 'SARIMA (Weekly Seasonal)'}
- Forecast Horizon: ${horizonDays || 14} days
- Current Children in HHS Care: ${kpis?.currentCareLoad || 8420}
- Projected Peak Care Load: ${kpis?.projectedPeak || 11250}
- System Licensed Bed Capacity: ${capacityThreshold || 12000}
- Capacity Breach Risk Probability: ${kpis?.breachProbability || '38%'}
- Net Flow Imbalance (Transfers - Discharges): ${kpis?.netPressure || '+245 children/day'}
- Advance Surge Warning Lead Time: ${kpis?.surgeLeadTime || '9 days'}
- Simulated Intake Surge Adjustment: ${surgePercent ? `${surgePercent}%` : 'Standard Baseline'}

Please structure your response into 3 crisp sections with markdown bullet points:
1. 🚨 **Capacity Risk & Warning Assessment**: Direct statement of risk level, days to potential capacity breach, and bottleneck causes.
2. 📊 **Predictive Intelligence & Flow Dynamic**: Breakdown of intake vs. discharge rate gap and placement bottleneck.
3. 🛡️ **Actionable Operational Recommendations**: 3 concrete, prioritized steps for shelter capacity scaling, caseworker allocation, and discharge acceleration.

Keep the tone formal, highly objective, executive-ready, and data-backed.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      res.json({ summary: response.text });
    } catch (err: any) {
      console.error("Error generating executive summary:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI executive summary" });
    }
  });

  // AI Support & Intelligence Q&A Assistant Endpoint
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: "Gemini API Key is not configured. Please set GEMINI_API_KEY."
        });
      }

      const { messages, context } = req.body;
      const lastMessage = messages[messages.length - 1]?.content || "What are the key takeaways from the forecast?";

      const systemInstruction = `You are the HHS UAC Program Predictive Intelligence Assistant, an expert in time-series forecasting, child welfare operations, border care load analytics, and placement demand optimization.

Contextual information about current dashboard state:
${JSON.stringify(context || {})}

Answer the user's technical or policy question accurately, concisely, and professionally. Explain mathematical concepts (ARIMA, Holt-Winters, Random Forest, MAE/RMSE/MAPE, walk-forward validation) in accessible language if asked. Focus on practical insights for healthcare and child-welfare planners.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: lastMessage,
        config: {
          systemInstruction,
        }
      });

      res.json({ reply: response.text });
    } catch (err: any) {
      console.error("Error in chat endpoint:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI chat response" });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Predictive Care Load Forecast Server running on http://localhost:${PORT}`);
  });
}

startServer();
