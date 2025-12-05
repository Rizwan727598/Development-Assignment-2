import express, { Request, Response } from "express";
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.join(process.cwd(), ".env") });

const app = express();
const port = 5000;

// Body parser
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.CONNECTION_STR,
});

// Initialize database
const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        age INT,
        phone VARCHAR(15),
        address TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log("Database initialized successfully!");
  } catch (err) {
    console.error("Database initialization error:", err);
  }
};

initDb();

// Routes
app.get("/", (req: Request, res: Response) => {
  res.send("Hellooo World!");
});

app.post("/", (req: Request, res: Response) => {
  console.log("Received body:", req.body);

  res.status(201).json({
    success: true,
    message: "api is working",
    data: req.body,
  });
});

// Start server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
