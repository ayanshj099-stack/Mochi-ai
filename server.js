
const express = require("express");
const OpenAI = require("openai");

const app = express();

app.use(express.json({ limit: "1mb" }));
app.use(express.static(__dirname));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OpenAI API key is not configured."
      });
    }

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    const safeHistory = Array.isArray(history)
      ? history.slice(-10).filter(item =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
        )
      : [];

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions:
        "You are Mochi, a friendly and helpful AI assistant. Answer questions clearly. Support Hindi, English and other languages. Help with education, coding, maths, science and general knowledge.",
      input: [
        ...safeHistory,
        { role: "user", content: message.trim() }
      ]
    });

    res.json({
      reply: response.output_text || "Sorry, please try again."
    });

  } catch (error) {
    console.error("Mochi error:", error.message);

    res.status(500).json({
      error: "Mochi could not answer. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Mochi Chat is running on port " + PORT);
});
