const { Sequelize } = require('sequelize');

// ⚙️ Configuración de la conexión a MySQL
const sequelize = new Sequelize('backend_db', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

// 🧠 Probar la conexión
sequelize.authenticate()
  .then(() => console.log('✅ Conectado a la base de datos MySQL'))
  .catch(err => console.error('❌ Error al conectar con MySQL:', err));

module.exports = sequelize;
