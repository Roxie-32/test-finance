import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("GEMINI_API_KEY environment variable is not defined.");
}

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Daily Finance Tip deep dive
app.post("/api/tip/go-deeper", async (req, res) => {
  const { title, summary } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  if (!ai) {
    return res.status(503).json({
      error: "Gemini API is not configured. Please add GEMINI_API_KEY to Secrets.",
    });
  }

  try {
    const prompt = `You are a friendly, warm, and empathetic personal finance coach. 
Explain this concept in depth for a beginner, avoiding dry jargon, and using clear real-life analogies:
Topic: "${title}"
Brief Idea: "${summary}"

Provide:
1. A simple, intuitive analogy that makes the concept instantly clear.
2. 2-3 practical, concrete examples of how this plays out in real life.
3. 2-3 immediate, actionable steps they can take today to apply this concept.
Keep the tone encouraging, warm, and highly inviting. Format with clear headings and bullet points.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are FinancIQ's Warm Personal Finance Coach. Your goal is to make finance feel accessible, comfortable, and simple.",
      }
    });

    res.json({ content: response.text });
  } catch (error: any) {
    console.error("Error in /api/tip/go-deeper:", error);
    res.status(500).json({ error: error.message || "Failed to generate content" });
  }
});

// API: Ask the Finance Coach chat
app.post("/api/coach/ask", async (req, res) => {
  const { messages } = req.body; // Array of { role: 'user' | 'model', content: string }
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required" });
  }

  if (!ai) {
    return res.status(503).json({
      error: "Gemini API is not configured. Please add GEMINI_API_KEY to Secrets.",
    });
  }

  try {
    // Transform chat messages to Gemini's content format
    const contents = messages.map((m) => ({
      role: m.role === "model" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: `You are FinancIQ's Personal Finance Coach, a warm, supportive, and accessible mentor.
- Completely avoid sterile, technical, or overly clinical explanations.
- Never judge the user or use dense financial jargon without immediately explaining it with a friendly analogy.
- Use simple terms, relatable everyday analogies, and clear, structured markdown.
- Provide actionable, realistic advice for everyday people (e.g. realistic budgeting, low-fee index funds, paying off high-interest debt, basic tax savings).
- Keep responses relatively concise (2-4 brief paragraphs with lists) so it remains inviting and easy to digest.`,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in /api/coach/ask:", error);
    res.status(500).json({ error: error.message || "Failed to chat with coach" });
  }
});

// API: News Decoder
app.post("/api/news/decode", async (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === "") {
    return res.status(400).json({ error: "Text snippet is required" });
  }

  if (!ai) {
    return res.status(503).json({
      error: "Gemini API is not configured. Please add GEMINI_API_KEY to Secrets.",
    });
  }

  try {
    const prompt = `Decode the following financial headline or news snippet:
"${text}"

You must decode it and provide a JSON response with exactly these four keys:
- whatItMeans: Explain what this means in plain English (1-2 sentences, ultra-simple).
- whyItMatters: Explain why this is happening or why it's in the news (1-2 sentences).
- everydayImpact: Explain exactly how this affects an ordinary person, family, or budget (1-2 sentences).
- actionableStep: One clear, specific, humble, and realistic action the user can take or keep in mind.

Respond ONLY with a valid JSON object matching this schema. Do not include markdown formatting or blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            whatItMeans: { type: Type.STRING, description: "Plain English explanation of the news (1-2 sentences)." },
            whyItMatters: { type: Type.STRING, description: "Why this is happening or why it matters (1-2 sentences)." },
            everydayImpact: { type: Type.STRING, description: "How this affects everyday budgets or individuals (1-2 sentences)." },
            actionableStep: { type: Type.STRING, description: "One simple, concrete action or perspective to take." },
          },
          required: ["whatItMeans", "whyItMatters", "everydayImpact", "actionableStep"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Error in /api/news/decode:", error);
    res.status(500).json({ error: error.message || "Failed to decode news" });
  }
});

// Setup Vite or Static assets serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
