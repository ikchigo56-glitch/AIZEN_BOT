import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory bot metrics
let stats = {
  startTime: Date.now(),
  commandsProcessed: 28,
  messagesHandled: 42,
  activePersona: "mastermind",
  spiritualPressure: "99.8%",
  serverStatus: "OPTIMAL",
};

// Fallback response engine for Aizen when Gemini API key is not present or rate limited
const fallbackResponses: Record<string, string[]> = {
  mastermind: [
    "Since when were you under the impression that you were in control? Let us re-examine your strategy from first principles.",
    "Admiration is the state furthest from understanding. State your query clearly, and I shall unveil what lies beyond the surface.",
    "A plan without foresight is merely wishful thinking. I have already anticipated three possible outcomes for your problem.",
    "No one stands on the top of the world. Not you, not me, not even gods. But the throne's vacancy ends here. How may I guide your ascension?",
    "Every development proceeds exactly according to my calculations. Tell me what objective you wish to materialize next."
  ],
  captain: [
    "A gentle smile hides the sharpest resolve. What matter requires the attention of the 5th Division today?",
    "Patience, my friend. True strength lies not in haste, but in understanding every variable before drawing your blade.",
    "Allow me to assist with your research. Knowledge is the foundation upon which order is maintained."
  ],
  tactician: [
    "Executing tactical decomposition. Variable analyzed: your constraints are manageable if we isolate the primary bottleneck.",
    "Strategy protocol initiated. Step 1: Remove unneeded dependencies. Step 2: Establish direct control of the core loop.",
    "A tactical victory is meaningless if the operational cost exceeds the reward. Here is the optimal sequence to proceed."
  ],
  architect: [
    "Code architecture is much like manipulating the Soul Society: precision, strict interfaces, and unbreakable modularity.",
    "Refactoring proposal ready. Eliminate the circular dependencies and construct an immutable data pipeline.",
    "Your algorithm can achieve O(1) lookup if we structure the cache hierarchy appropriately. Let us inspect the implementation."
  ]
};

// Lazy initialize Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", bot: "AIZEN_BOT", timestamp: new Date().toISOString() });
});

// API Bot Status & Telemetry
app.get("/api/bot/status", (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - stats.startTime) / 1000);
  res.json({
    ...stats,
    uptimeSeconds,
    uptimeFormatted: `${Math.floor(uptimeSeconds / 60)}m ${uptimeSeconds % 60}s`,
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    model: process.env.GEMINI_API_KEY ? "gemini-2.5-flash" : "aizen-heuristic-core",
    memoryUsageMB: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1),
  });
});

// API Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, persona = "mastermind", systemPrompt = "", chatHistory = [] } = req.body;
    stats.messagesHandled++;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();

    if (ai) {
      try {
        const basePersonaPrompt = `You are Aizen Bot (inspired by Sosuke Aizen) - a calm, profoundly intelligent, commanding, and eloquent AI assistant and strategic mastermind.
Persona mode: ${persona}.
${systemPrompt ? `User custom instructions: ${systemPrompt}` : ""}
Answer with intellectual poise, strategic depth, and high capability. If the user asks for code, strategy, explanations, or creative tasks, provide brilliant and structured answers while keeping a subtle aura of commanding sophistication.`;

        // Build contents from history
        const formattedHistory = chatHistory.slice(-6).map((h: any) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }]
        }));

        const contents = [
          ...formattedHistory,
          { role: "user", parts: [{ text: message }] }
        ];

        let response;
        try {
          response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
              systemInstruction: basePersonaPrompt,
              temperature: 0.7,
            }
          });
        } catch {
          // Fallback to gemini-2.5-flash / gemini-3.7-flash if needed
          response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
              systemInstruction: basePersonaPrompt,
              temperature: 0.7,
            }
          });
        }

        const reply = response.text || "Everything has transpired according to my expectations.";
        return res.json({
          reply,
          persona,
          engine: "gemini-ai",
          timestamp: new Date().toISOString(),
        });
      } catch (geminiErr: any) {
        console.warn("Gemini API error, falling back to mastermind heuristic engine:", geminiErr?.message || geminiErr);
      }
    }

    // Heuristic Fallback
    const responses = fallbackResponses[persona] || fallbackResponses.mastermind;
    const randomPick = responses[Math.floor(Math.random() * responses.length)];
    
    // Dynamic context enrichment
    let simulatedReply = randomPick;
    const lower = message.toLowerCase();

    if (lower.includes("hello") || lower.includes("hi") || lower.includes("who are you")) {
      simulatedReply = "Welcome. I am AIZEN BOT. Whether you seek strategic planning, architectural analysis, command execution, or pure intellect—everything shall proceed according to plan.";
    } else if (lower.includes("code") || lower.includes("bug") || lower.includes("function") || lower.includes("react")) {
      simulatedReply = `Analyzing your request: "${message}".\n\nTo master this, consider decomposing the state flow into deterministic layers:\n\`\`\`typescript\n// Mastermind State Handler\nconst executePlan = async <T>(task: () => Promise<T>): Promise<T> => {\n  console.log("Anticipating every variable...");\n  return await task();\n};\n\`\`\`\nMaintain absolute type safety and eliminate side effects.`;
    } else if (lower.includes("strategy") || lower.includes("plan") || lower.includes("help")) {
      simulatedReply = `Your query involves: "${message}".\n\nHere is the 3-phase strategic breakdown:\n1. **Observation**: Isolate the core dependencies and eliminate noise.\n2. **Deception & Control**: Ensure safeguards and redundancy before execution.\n3. **Decisive Execution**: Materialize the target state with zero hesitation.`;
    } else if (lower.includes("kyoka suigetsu") || lower.includes("shikai") || lower.includes("bankai")) {
      simulatedReply = "Shatter, Kyōka Suigetsu (鏡花水月). Complete hypnosis controls all five senses. From this moment forward, perception itself bends to our design.";
    } else {
      simulatedReply = `${randomPick}\n\nRegarding: "${message.slice(0, 80)}" — I have formulated the optimal path forward.`;
    }

    return res.json({
      reply: simulatedReply,
      persona,
      engine: "aizen-heuristic-core",
      note: "Connected via local Mastermind Heuristic Core. Add GEMINI_API_KEY to unlock limitless live generative intelligence.",
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Chat error:", error);
    res.status(500).json({ error: error.message || "Failed to generate reply" });
  }
});

// API Slash Command Execution
app.post("/api/bot/command", (req, res) => {
  const { command, args = [] } = req.body;
  stats.commandsProcessed++;

  const cmd = (command || "").toLowerCase().replace(/^\//, "");
  let responseData: any = {};

  switch (cmd) {
    case "status":
      responseData = {
        title: "Aizen Bot Diagnostic",
        content: `Spiritual Pressure: 99.8%\nKyoka Suigetsu: Synchronized\nActive Subsystems: 6/6\nLatency: 14ms\nProcessed Commands: ${stats.commandsProcessed}`,
        type: "system"
      };
      break;
    case "quote":
      const quotes = [
        "Admiration is the state furthest from understanding.",
        "Fear is necessary for evolution. The fear that one could be extinguished at any moment.",
        "Since when were you under the impression that I wasn't using Kyōka Suigetsu?",
        "No one stands on the top of the world. But the unbearable vacancy of the throne will come to an end.",
        "Reason exists for those who cannot live without clinging to it."
      ];
      responseData = {
        title: "Aizen's Maxim",
        content: quotes[Math.floor(Math.random() * quotes.length)],
        type: "quote"
      };
      break;
    case "bankai":
    case "shikai":
      responseData = {
        title: "Kyōka Suigetsu Release",
        content: "砕けろ、鏡花水月 (Shatter, Kyōka Suigetsu). Complete Hypnosis Activated.",
        type: "action"
      };
      break;
    case "strategy":
      responseData = {
        title: "Strategic Matrix Calculation",
        content: `Target: ${args.join(" ") || "Omnipresent Dominance"}\nConfidence: 99.98%\nOptimal Move: Consolidate resources, conceal primary intent, strike with absolute precision.`,
        type: "strategy"
      };
      break;
    case "hollowfy":
      responseData = {
        title: "Hōgyoku Metamorphosis",
        content: "Transcending boundaries between Shinigami and Hollow. Soul capacity elevated by +400%.",
        type: "action"
      };
      break;
    default:
      responseData = {
        title: `Command /${cmd}`,
        content: `Executed /${cmd} ${args.join(" ")}. Variable recorded in memory matrix.`,
        type: "info"
      };
  }

  res.json(responseData);
});

async function startServer() {
  // Vite middleware for development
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
    console.log(`AIZEN BOT running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
