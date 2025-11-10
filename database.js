const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("backend_db", "root", "", {
  host: "localhost",
  port: 3306, // 👈 cámbialo si XAMPP dice 3307
  dialect: "mysql",
});

module.exports = sequelize;
