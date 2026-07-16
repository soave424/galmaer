import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// Path to store central database of Hall of Fame
const DB_FILE = path.join(process.cwd(), "hall_of_fame.json");

// Helper to read database
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    return { baseball: [], dog: [], cat: [] };
  }
  try {
    const data = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch (e) {
    return { baseball: [], dog: [], cat: [] };
  }
}

// Helper to write database
function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (e) {
    console.error("Failed to write database file:", e);
  }
}

// API Routes
app.get("/api/hall-of-fame", (req, res) => {
  const db = readDB();
  res.json(db);
});

app.post("/api/hall-of-fame", (req, res) => {
  const { category, name, score, title, date } = req.body;
  if (!category || !name) {
    return res.status(400).json({ error: "Category and name are required." });
  }

  const db = readDB();
  if (!db[category]) {
    db[category] = [];
  }

  // Create new entry
  const newEntry = {
    name,
    score: score || 0,
    title: title || "명예로운 회원",
    date: date || new Date().toLocaleDateString("ko-KR"),
  };

  db[category].push(newEntry);
  
  // Sort descending by score
  db[category].sort((a: any, b: any) => (b.score || 0) - (a.score || 0));

  writeDB(db);
  res.json({ success: true, entry: newEntry, list: db[category] });
});

// Setup Vite Dev server or Production static serving
async function setupServer() {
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

setupServer();
