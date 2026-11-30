const { Sequelize } = require("sequelize");
const config = require("../config/config");

const dbConfig = config.development;
// Constructeur Sequelize
const sequelize = new Sequelize(
  dbConfig.name,
  dbConfig.username,
  dbConfig.password,
  {
    port: Number(dbConfig.port),
    host: dbConfig.host,
    dialect: "postgres",
    logging: false,
  },
);

module.exports = sequelize;
