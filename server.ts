import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Server-side Gemini AI support initialization
  let aiClient: GoogleGenAI | null = null;
  const getAI = () => {
    if (!aiClient && process.env.GEMINI_API_KEY) {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  };

  // API: Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", name: "MindSetu API" });
  });

  // API: AI Mental Health Support Chat
  app.post("/api/ai-support", async (req, res) => {
    try {
      const { messages, userMessage, mode, tone } = req.body;
      const ai = getAI();

      if (!ai) {
        // Safe fallback response if API key is not configured yet
        let fallbackReply = "I'm here for you. Take a slow, deep breath in... and gently exhale. Whatever you're carrying right now, it is valid and you don't have to carry it alone. How can I best support you today?";
        if (mode === 'grounding') {
          fallbackReply = "Let's ground right now together. Feel your feet resting flat on the ground. Take a slow breath in for 4 counts... hold for 4... and gently exhale for 4. What are 3 things you can see in front of you right now?";
        } else if (mode === 'academic') {
          fallbackReply = "Academic overwhelm can make starting feel like climbing a mountain. Let's take that giant mountain and break off just one pebble. What is the single smallest 5-minute task on your list?";
        } else if (mode === 'cbt') {
          fallbackReply = "When our minds jump to catastrophic conclusions, our nervous system reacts as if it's already true. What thought is distressing you the most right now, and what would a compassionate friend say about it?";
        } else if (mode === 'sleep') {
          fallbackReply = "Let's prepare your body and mind for rest. Dim your lights, unclench your jaw, and let your shoulders drop. You don't have to solve tomorrow's problems tonight. Would you like a guided body scan?";
        }
        return res.json({
          reply: fallbackReply,
          groundingTip: "Try the 4-4-4 Box Breathing: Inhale for 4s, hold for 4s, exhale for 4s.",
        });
      }

      let modeFocus = "";
      if (mode === "grounding") {
        modeFocus = "Focus heavily on somatic grounding, box breathing, 5-4-3-2-1 sensory awareness, and soothing nervous system panic.";
      } else if (mode === "academic") {
        modeFocus = "Focus on academic triage, overcoming procrastination paralysis, breaking large assignments into 5-minute atomic steps, and combating perfectionism.";
      } else if (mode === "cbt") {
        modeFocus = "Focus on cognitive behavioral thought reframing: gently identify cognitive distortions (all-or-nothing, catastrophizing, mind-reading) and help guide toward balanced, evidence-based perspectives.";
      } else if (mode === "sleep") {
        modeFocus = "Focus on nighttime winding down, calming racing thoughts, non-sleep deep rest (NSDR), and releasing tomorrow's worries.";
      } else if (mode === "communication") {
        modeFocus = "Focus on interpersonal effectiveness, non-violent communication, scripts for setting healthy boundaries with roommates, group project partners, or family.";
      }

      const toneGuidance = tone === "actionable" 
        ? "Be structured, practical, providing clear bulleted steps and micro-actions." 
        : tone === "reflective" 
        ? "Be introspective, asking gentle open-ended questions that help the user process emotions deeply." 
        : "Be warm, deeply compassionate, validating, and soothing.";

      const systemInstruction = `You are MindSetu AI Support, an empathetic, evidence-based mental health and emotional wellness companion for university students.
Your mission:
- ${toneGuidance}
- ${modeFocus || "Provide warm validation, active listening, and evidence-based coping strategies."}
- Keep replies concise, conversational, caring, and easy to digest (2-4 short paragraphs maximum). Use bullet points for steps when helpful.
- Never diagnose medical or psychological conditions, and always emphasize that you are an AI support tool complement to human professionals.
- If a user mentions self-harm, severe crisis, or hopelessness, always warmly suggest reaching out to the 988 Suicide & Crisis Lifeline (call/text 988) or campus crisis support immediately.
- Offer actionable gentle next steps, like a quick grounding exercise or reflection prompt.`;

      // Build conversation history
      let promptText = "";
      if (Array.isArray(messages) && messages.length > 0) {
        promptText = messages
          .map((m: { role: string; content: string }) => `${m.role === "user" ? "Student" : "MindSetu AI"}: ${m.content}`)
          .join("\n\n");
        promptText += `\n\nStudent: ${userMessage}\nMindSetu AI:`;
      } else {
        promptText = `Student: ${userMessage}\nMindSetu AI:`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "I'm listening and here to support you. What's on your mind?";
      res.json({ reply });
    } catch (err: unknown) {
      console.error("AI support error:", err);
      res.json({
        reply:
          "I hear you. When things feel heavy, pausing to acknowledge your feelings is a courageous first step. Let's take a deep breath together. What feels most urgent right now?",
      });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MindSetu server running on http://localhost:${PORT}`);
  });
}

startServer();
