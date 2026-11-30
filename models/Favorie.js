"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Favorie extends Model {
    static associate({ Article, User }) {
      this.belongsTo(User, { foreignKey: "user_id", as: "user" });
      this.belongsTo(Article, {
        foreignKey: "article_id",
        as: "article",
      });
    }
  }
  Favorie.init(
    {
      user_id: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      article_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Favorie",
      tableName: "favories",
      timestamps: true,
    },
  );
  return Favorie;
};
