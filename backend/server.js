// backend/server.js
import express from "express";
import cors from "cors";
import pool from "./db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Add a car
app.post("/cars", async (req, res) => {
  try {
    const { make, model, year } = req.body;
    const result = await pool.query(
      "INSERT INTO cars (make, model, year) VALUES ($1, $2, $3) RETURNING *",
      [make, model, year]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Search cars
app.get("/cars", async (req, res) => {
  try {
    const search = req.query.q || "";
    const result = await pool.query(
      `SELECT * FROM cars 
       WHERE CONCAT(make, ' ', model, ' ', year) ILIKE $1`,
      [`%${search}%`]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));