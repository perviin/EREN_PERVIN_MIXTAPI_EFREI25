require("dotenv").config();
const express = require("express");
const cors = require("cors");

// connexion dbs
const { pool, initTables } = require("./config/db.postgres");
const { connectMongo } = require("./config/db.mongo");

// routes
const userRoutes = require("./routes/userRoutes");
const bookRoutes = require("./routes/bookRoutes");
const profileRoutes = require("./routes/profileRoutes");
const hybridRoutes = require("./routes/hybridRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// middlewares
app.use(cors());
app.use(express.json());

// health
app.get("/api/status", (req, res) => {
  res.json({
    status: "ok",
    postgres: pool.totalCount > 0 ? "connected" : "disconnected",
    mongo:
      require("mongoose").connection.readyState === 1
        ? "connected"
        : "disconnected",
    time: new Date().toISOString(),
  });
});

// mount routes
app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/profiles", profileRoutes);
app.use("/api/user-full", hybridRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Route inconnue" });
});

// gérer erreur
app.use((err, req, res, next) => {
  console.error("Erreur serveur:", err.message);
  res
    .status(500)
    .json({ error: "Erreur interne serveur", details: err.message });
});

// démmarage
async function start() {
  try {
    // postegre
    await initTables();

    // mongodb
    await connectMongo();

    // lancement serv
    app.listen(PORT, () => {
      console.log(`\nAPI Bookly+ prête sur http://localhost:${PORT}`);
      console.log(`Status: http://localhost:${PORT}/api/status\n`);
    });
  } catch (error) {
    console.error("Échec du démarrage:", error.message);
    process.exit(1);
  }
}

start();
