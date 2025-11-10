const { DataTypes } = require("sequelize");
const sequelize = require("./database");

const User = sequelize.define("users", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nombre: {
    type: DataTypes.STRING(150)
  },
  apellido: {
    type: DataTypes.STRING(150)
  },
  correo: {
    type: DataTypes.STRING(200)
  },
  password: {
    type: DataTypes.STRING(255)
  }
});

module.exports = User;
