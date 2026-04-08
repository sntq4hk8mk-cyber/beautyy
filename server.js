const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// PostgreSQL bağlantı
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "beauty_vlog",
  password: "12345",
  port: 5432,
});

//  REGISTER 
app.post("/register", async (req, res) => {
    const { name, surname, email, password } = req.body;
    
    console.log("Qeydiyyat sorğusu gəldi:", name, surname); // Terminalda yoxlamaq üçün

    try {
        // Mütləq "user" dırnaqda olmalıdır və qarşısında await olmalıdır
        const result = await pool.query(
            'INSERT INTO "user" (name, surname, email, password) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, surname, email, password]
        );

        console.log("Bazaya uğurla yazıldı:", result.rows[0]);
        res.status(200).json({ success: true, message: "Məlumat bazaya yazıldı!" });
    } catch (err) {
        console.error("Baza xətası:", err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});
// ================= LOGIN =================
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query(
    'SELECT * FROM "user" WHERE email=$1 AND password=$2',
    [email, password]
  );

  if (result.rows.length > 0) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// ================= CONTACT =================
app.post("/contact", async (req, res) => {
  const { email, subscribed } = req.body;

  await pool.query(
    "INSERT INTO messages(email, subscribed) VALUES ($1,$2)",
    [email, subscribed]
  );

  res.json({ message: "Göndərildi" });
});

app.listen(3000, () => {
  console.log("Server işləyir → http://localhost:3000");
});