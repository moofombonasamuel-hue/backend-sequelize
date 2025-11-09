const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("electron_app", "root", "", {
  host: "localhost",
  port: 3306,  // ✅ TU MYSQL ESTÁ AQUÍ
  dialect: "mysql"
});

module.exports = sequelize;
