const mongoose = require("mongoose");

async function connectMongo() {
  try {
    const uri =
      process.env.MONGO_URI || "mongodb://localhost:27017/bookly_nosql";

    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connecté");
  } catch (error) {
    console.error("❌ Erreur connexion MongoDB:", error.message);
    process.exit(1);
  }
}

mongoose.connection.on("error", (err) => {
  console.error("Erreur MongoDB:", err.message);
});

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB déconnecté");
});

module.exports = { connectMongo };
