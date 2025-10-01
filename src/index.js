import express from "express";
import db, { testConnection, createTables } from "./db/db.js";
import Administrador from "./models/Administrador.js";
import Cliente from "./models/Cliente.js";
import clienteRoutes from "./routes/ClienteRoutes.js";
import authRoutes from "./routes/AuthRoutes.js";

const app = express();
app.use(express.json());

app.use(express.json());

app.listen(3000, () => {
  console.log(`API escuchando en http://localhost:3000`);
});

app.get("/", (req, res) => {
  res.send("Api funcionando");
});

// Llamadas a funciones de DB
//testConnection();
//createTables();

//endpoints
app.use("/auth", authRoutes);
app.use("/clientes", clienteRoutes);
