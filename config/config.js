require("dotenv").config();

module.exports = {
  password: process.env.BD_PASSWORD,
  username: process.env.BD_USERNAME,
  name: process.env.BD_NAME,
  port: process.env.BD_PORT,
  host: process.env.BD_HOST,
};
