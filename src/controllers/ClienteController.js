import { listar as listarClientes, actualizarCliente as actualizarClienteS } from "../services/ClienteService.js";


export async function listar(req, res) {
  try {
    const clientes = await listarClientes();
    res.json(clientes);
  } catch (error) {
    console.error("Error al obtener clientes:", error);
    res.status(500).json({ message: "Error al obtener clientes", error: error.message });
  }
}

export async function actualizarCliente(req, res) {
  try {
    const { id } = req.params;
    const nuevosDatos = req.body;

    const clienteActualizado = await actualizarClienteS(id, nuevosDatos);

    res.json({
      message: "Cliente actualizado correctamente",
      cliente: clienteActualizado
    });
  } catch (error) {
    console.error("Error al actualizar cliente:", error);
    res.status(500).json({ message: "Error al actualizar cliente", error: error.message });
  }
}

