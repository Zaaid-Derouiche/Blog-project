"use strict";

const { DataTypes } = require("sequelize");

const sequelize = require("./db");

const User = require("./user")(sequelize, DataTypes);
const Article = require("./Article")(sequelize, DataTypes);
const Commentaire = require("./Commentaire")(sequelize, DataTypes);
const Favorie = require("./Favorie")(sequelize, DataTypes);

// Regrouper les modèles
const db = {
  sequelize,
  User,
  Article,
  Commentaire,
  Favorie,
};

// 4. Initialiser les associations
Object.values(db).forEach((model) => {
  if (model && typeof model.associate === "function") {
    model.associate(db);
  }
});

module.exports = db;
