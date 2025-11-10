// ✅ Importaciones
const express = require("express");
const cors = require("cors");
const { Sequelize, DataTypes } = require("sequelize");

// ✅ Configuración de Express
const app = express();
app.use(express.json());
app.use(cors());

// ✅ Conexión a MySQL
const sequelize = new Sequelize("backend_db", "root", "", {
  host: "localhost",
  port: 3306, // <-- tu puerto de MySQL (ajústalo si es diferente)
  dialect: "mysql",
});

// ✅ Definir el modelo "User"
const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
});

// ✅ Sincronizar con la base de datos
sequelize
  .sync()
  .then(() => {
    console.log("✅ Conectado a MySQL y modelo sincronizado");
  })
  .catch((error) => {
    console.error("❌ Error al conectar con MySQL:", error);
  });

// ✅ Rutas básicas
app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente 🚀");
});

// ✅ Crear usuario
app.post("/create-user", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Error al crear usuario" });
  }
});

// ✅ Leer todos los usuarios
app.get("/users", async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
});

// PUT: Actualizar usuario por ID
app.put("/update-user/:id", async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    await user.update(req.body);
    res.json({ message: "Usuario actualizado correctamente", user });
  } catch (error) {
    console.error("❌ Error al actualizar usuario:", error);
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
});

// ✅ Eliminar usuario
app.delete("/delete-user/:id", async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    await user.destroy();
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
});

// ✅ Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor backend corriendo en http://localhost:${PORT}`);
});


