
require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/status", (req, res) => {
  res.json({
    app: "Yordamchi AI",
    status: "ready",
    ai: "not_connected"
  });
});

app.post("/api/chat", async (req, res) => {
  const message = req.body.message;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({
      error: "Iltimos, xabar yozing."
    });
  }

  res.json({
    reply: "Xabaringiz qabul qilindi. AI xizmati hali ulanmagan. Keyingi bosqichda haqiqiy AI ulaymiz."
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Yordamchi AI: http://localhost:${PORT}`);
});

