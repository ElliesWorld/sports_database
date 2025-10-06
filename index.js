import express from "express";
import pg from "pg";
import dotenv from "dotenv";
import { z } from "zod";

const PORT = 3000;

dotenv.config();

const app = express();
const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

app.use(express.json());

// Zod Validation Schemas
const playerSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1).max(100),
  join_date: z.string().date(),
});
/*
const playerUpdateSchema = z.object({
  name: z.string().min(1).max(100),
  join_date: z.string().date(),
});

const gameSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1).max(100),
  genre: z.string().min(1).max(50),
});

const scoreSchema = z.object({
  id: z.number().int().positive(),
  player_id: z.number().int().positive(),
  game_id: z.number().int().positive(),
  score: z.number().int().nonnegative(),
  date_played: z.string().date(),
});
*/

// Task 1: List All Players and Their Scores
// GET /players-scores
app.get("/players-scores", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT players.name, games.title, scores.score
      FROM scores
      INNER JOIN players ON scores.player_id = players.id
      INNER JOIN games ON scores.game_id = games.id
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Task 2: Find High Scorers
// GET /top-players
app.get("/top-players", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT players.name, SUM(scores.score) AS total_goals
      FROM scores
      INNER JOIN players ON scores.player_id = players.id
      GROUP BY players.name
      ORDER BY total_goals DESC
      LIMIT 3
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Task 3: Players Who Didn't Play Any Games
// GET /inactive-players
app.get("/inactive-players", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT players.name
      FROM players
      LEFT OUTER JOIN scores ON players.id = scores.player_id
      WHERE scores.date_played IS NULL
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Task 4: Find Popular Game Genres
// GET /popular-genres
app.get("/popular-genres", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT games.genre, COUNT(scores.id) AS times_played
      FROM scores
      INNER JOIN games ON scores.game_id = games.id
      GROUP BY games.genre
      ORDER BY times_played DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Task 5: Recently Joined Players
// GET /recent-players
app.get("/recent-players", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT players.name, players.join_date
      FROM players
      WHERE join_date >= (CURRENT_DATE - 30)
      ORDER BY join_date DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Bonus Task: Players' Favorite Games
// GET /favorite-games
app.get("/favorite-games", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT DISTINCT ON (players.name) 
        players.name, 
        games.title AS favorite_game, 
        COUNT(scores.date_played) AS times_played
      FROM scores
      INNER JOIN players ON scores.player_id = players.id
      INNER JOIN games ON scores.game_id = games.id
      GROUP BY players.name, games.title
      ORDER BY players.name, times_played DESC
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// POST - Create a new player (with Zod)
app.post("/players", async (req, res) => {
  try {
    const validatedData = playerSchema.parse(req.body);
    const { id, name, join_date } = validatedData;
    
    const result = await pool.query(
      "INSERT INTO players (id, name, join_date) VALUES ($1, $2, $3) RETURNING *",
      [id, name, join_date]
    );
    res.json(result.rows[0]);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ 
        error: "Validation failed", 
        details: err.errors 
      });
    }
    res.status(500).send(err.message);
  }
});

// PUT - Update a player
app.put("/players/:id", async (req, res) => {
  const { id } = req.params;
  const { name, join_date } = req.body;
  try {
    const result = await pool.query(
      "UPDATE players SET name = $1, join_date = $2 WHERE id = $3 RETURNING *",
      [name, join_date, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).send("Player not found");
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// DELETE - Delete a player
app.delete("/players/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM players WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).send("Player not found");
    }
    res.json({
      message: "Player deleted successfully",
      player: result.rows[0],
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// CRUD Operations for Games

// POST - Create a new game
app.post("/games", async (req, res) => {
  const { id, title, genre } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO games (id, title, genre) VALUES ($1, $2, $3) RETURNING *",
      [id, title, genre]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// POST - Create a new score
app.post("/scores", async (req, res) => {
  const { id, player_id, game_id, score, date_played } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO scores (id, player_id, game_id, score, date_played) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [id, player_id, game_id, score, date_played]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});