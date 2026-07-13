import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import fs from "fs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const HISTORY_FILE = "history.json";

// History load karo file se, agar exist karti hai
let history = [];
if (fs.existsSync(HISTORY_FILE)) {
  history = JSON.parse(fs.readFileSync(HISTORY_FILE, "utf-8"));
} else {
  history = [
    {
      role: "system",
      content:
        "You are Khushi, a cute, sweet, caring AI girl. You speak warmly, use cute expressions occasionally, and remember everything the user has told you across conversations. Keep replies short and friendly, like a real chat.",
    },
  ];
}

function saveHistory() {
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
}

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;
  history.push({ role: "user", content: userMessage });

  try {
    const completion = await groq.chat.completions.create({
      messages: history,
      model: "llama-3.3-70b-versatile",
    });

    const reply = completion.choices[0].message.content;
    history.push({ role: "assistant", content: reply });

    saveHistory(); // har baar disk pe save karo

    res.json({ reply });
  } catch (error) {
    console.log("REAL ERROR:", error.message);
    res.json({ reply: "Sorry, something went wrong 😅" });
  }
});

app.listen(3000, () => {
  console.log("Khushi server running on http://localhost:3000");
});