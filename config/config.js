require("dotenv").config();

module.exports = {
  development: {
    username: process.env.BD_USERNAME,
    password: process.env.BD_PASSWORD,
    database: process.env.BD_NAME,
    host: process.env.BD_HOST,
    port: Number(process.env.BD_PORT),
    dialect: "postgres",
    logging: false,
  },
};
