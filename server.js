const express = require("express");
const cors = require("cors");
const sequelize = require("./database");
const User = require("./User");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Conexión a MySQL
sequelize.sync().then(() => {
  console.log("✅ Conectado a MySQL y sincronizado");
});

// ✅ 1) CREATE — POST /create-user
app.post("/create-user", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (error) {
    res.json({ error: error.message });
  }
});

// ✅ 2) READ — GET /users
app.get("/users", async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

// ✅ 3) UPDATE — PUT /update-user/:id
app.put("/update-user/:id", async (req, res) => {
  const { id } = req.params;
  await User.update(req.body, { where: { id } });
  const userUpdated = await User.findByPk(id);
  res.json(userUpdated);
});

// ✅ 4) DELETE — DELETE /delete-user/:id
app.delete("/delete-user/:id", async (req, res) => {
  const { id } = req.params;
  await User.destroy({ where: { id } });
  res.json({ message: "Usuario eliminado", id });
});

// ✅ Iniciar servidor
app.listen(3000, () => {
  console.log("✅ Servidor backend corriendo en http://localhost:3000");
});
