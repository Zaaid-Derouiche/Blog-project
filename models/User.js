"use strict";

const { Model } = require("sequelize");

module.exports = (Sequelize, DataTypes) => {
  class User extends Model {
    static associate({ Article, Commentaire, Favorie }) {
      this.hasMany(Article, {
        foreignKey: "user_id",
        as: "articles",
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      });
      this.hasMany(Commentaire, {
        foreignKey: "user_id",
        as: "commentaires",
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      });
      this.belongsToMany(Article, {
        through: Favorie,
        foreignKey: "user_id",
        otherKey: "article_id",
        as: "articlesFavoris",
      });
    }
  }
  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
      },
      nom: { type: DataTypes.STRING, allowNull: false },
      prenom: { type: DataTypes.STRING, allowNull: false },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      timestamps: true, //indique à Sequelize de gérer automatiquement createdAt et updatedAt.
    },
  );
  return User;
};
