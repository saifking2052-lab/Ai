const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN
    ? process.env.ALLOWED_ORIGIN.split(",").map(x => x.trim())
    : true
}));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "GLORY AI Backend" });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(500).json({
        error: "Server-এ OPENROUTER_API_KEY সেট করা হয়নি।"
      });
    }

    const { message, mode = "chat", history = [] } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "message দিতে হবে।" });
    }

    const modeInstructions = {
      chat: "তুমি GLORY AI, সহায়ক বাংলা AI সহকারী। সত্য ও পরিষ্কার উত্তর দাও।",
      code: "তুমি দক্ষ সফটওয়্যার ডেভেলপার। সম্পূর্ণ কোড, ফাইলের নাম এবং চালানোর নির্দেশনা দাও।",
      app: "তুমি অ্যাপ ডেভেলপার। অ্যাপের পরিকল্পনা, সম্পূর্ণ source code এবং build নির্দেশনা দাও।",
      file: "তুমি ফাইল তৈরিতে সহায়তা করো। প্রয়োজনীয় ফাইলের সম্পূর্ণ কনটেন্ট ও নাম দাও।"
    };

    const safeHistory = Array.isArray(history)
      ? history.slice(-12).filter(m =>
          m && ["user", "assistant"].includes(m.role) &&
          typeof m.content === "string"
        )
      : [];

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.APP_URL || "https://glory-ai.example",
        "X-Title": "GLORY AI"
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: modeInstructions[mode] || modeInstructions.chat },
          ...safeHistory,
          { role: "user", content: message }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();
    if (!response.ok) {
      const detail = data?.error?.message || `OpenRouter error (${response.status})`;
      return res.status(response.status).json({ error: detail });
    }

    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: "AI থেকে খালি উত্তর এসেছে।" });

    res.json({ reply, model: data.model || MODEL });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Backend সংযোগে সমস্যা হয়েছে। পরে আবার চেষ্টা করো।" });
  }
});

app.listen(PORT, () => {
  console.log(`GLORY AI Backend running on port ${PORT}`);
});
