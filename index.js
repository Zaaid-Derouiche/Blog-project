const express = require("express");

const app = express();

// Middleware natif pour lire le JSON pour recuperer body(JSON) des requetes
app.use(express.json());

// Importation des routes
const userRoutes = require("./routes/userRoutes");

// Enregistrement des routes
app.use("/api/users", userRoutes);

// Démarrage du serveur
app.listen(3210, () => {
  console.log("Server running on port 3210");
});
