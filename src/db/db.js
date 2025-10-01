import { Sequelize } from "sequelize";

//aca el 3er parametro es la contraseña, si la tienen vacia la dejan con ""
const db = new Sequelize("usuariosfm", "root", "", {
  host: "localhost",
  dialect: "mysql",
  port: 3306, //aca cambienlo al que tengan ustedes
});

// Función para probar la conexión con la db
export async function testConnection() {
  try {
    await db.authenticate();
    console.log("Database connection successful");
  } catch (error) {
    console.error("Connection error:", error);
  }
}

// Función para crear las tablas
export async function createTables() {
  try {
    await db.sync({ force: true });
    console.log("Tablas creadas exitosamente");
  } catch (error) {
    console.error("Error al crear tablas:", error.message);
  }
}

export default db;
