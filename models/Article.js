"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Article extends Model {
    static associate({ User, Commentaire, Favorie }) {
      this.belongsTo(User, { foreignKey: "user_id", as: "user" });
      this.hasMany(Commentaire, {
        foreignKey: "article_id",
        as: "commentaires",
      });
      this.belongsToMany(User, {
        through: Favorie,
        foreignKey: "article_id",
        otherKey: "user_id",
        as: "usersFavoris",
      });
    }
  }
  Article.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
      },
      title: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: false },
    },
    {
      sequelize,
      modelName: "Article",
      tableName: "articles",
      timestamps: true,
    },
  );
  return Article;
};
