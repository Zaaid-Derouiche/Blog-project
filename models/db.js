const { Sequelize } = require("sequelize");
const config = require("../config/config");

// Constructeur Sequelize
const sequelize = new Sequelize(config.name, config.username, config.password, {
  port: Number(config.port),
  host: config.host,
  dialect: "postgres",
  logging: false,
});

module.exports = sequelize;
