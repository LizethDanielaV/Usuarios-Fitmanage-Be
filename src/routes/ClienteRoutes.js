import { Router } from "express";
import {listar, actualizarCliente} from "../controllers/ClienteController.js";


const router = Router();

router.use((req, res, next) => {
  console.log(`Request method: ${req.method}, Request URL: ${req.originalUrl}`);
  next();
});

router.get("/", listar);
//actualizar cliente
router.put("/:id", actualizarCliente)

export default router;