import cliente from "../models/Cliente.js";

 import {NotFoundError, BadRequestError, InternalServerError, Conflict} from "../errors/Errores.js"; 

export async function listar() {
    return await cliente.findAll(); // Obtiene de la bd todos los clientes
};

export async function actualizarCliente(dni, nuevosDatos) {
    const clienteExistente = await cliente.findByPk(dni);
  
    if (!clienteExistente) {
      throw new Error("Cliente no encontrado");
    }

    await clienteExistente.update(nuevosDatos);
    return clienteExistente; 
  }

