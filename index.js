const express = require("express");

const app = express();

// Middleware natif pour lire le JSON pour recuperer body(JSON) des requetes
app.use(express.json());

// 2. Importation de Sequelize et des modèles initialisés

const db = require("../Blog-project/models");

async function startServer() {
  try {
    await db.sequelize.authenticate();

    console.log("Connexion à la base réussie.");

    app.listen(3210, () => {
      console.log("Server running on port 3210");
    });
  } catch (error) {
    console.error("Impossible de se connecter :", error);
    process.exit(1);
  }
}

startServer();

// Importation des routes
const userRoutes = require("./routes/userRoutes");

// Enregistrement des routes
app.use("/api/users", userRoutes);
