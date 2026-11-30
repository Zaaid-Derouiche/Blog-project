"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Commentaire extends Model {
    static associate({ User, Article }) {
      this.belongsTo(User, { foreignKey: "user_id", as: "user" });
      this.belongsTo(Article, { foreignKey: "article_id", as: "article" });
    }
  }
  Commentaire.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
      },
      title: { type: DataTypes.STRING, allowNull: false },
    },
    {
      sequelize,
      modelName: "Commentaire",
      tableName: "commentaires",
      timestamps: true,
    },
  );
  return Commentaire;
};
