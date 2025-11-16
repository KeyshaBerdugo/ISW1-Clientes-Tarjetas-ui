// services/tarjetaService.ts
export interface TarjetaData {
  cliente_id: number;
  numero_card: string;
  fecha_vencimiento: string;
  cupo_total: number;
}

// Crear tarjeta
export async function crearTarjeta(data: TarjetaData) {
  return fetch("http://localhost:4000/api/tarjetas", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

// Obtener clientes para el select
export interface Cliente {
  id_cliente: number;
  nombre_completo: string;
}

export async function getClientes(): Promise<Cliente[]> {
  const resp = await fetch("http://localhost:4000/api/clientes");
  if (!resp.ok) throw new Error("Error al obtener clientes");
  const data = await resp.json();
  return data;
}
// Obtener todas las tarjetas
export async function getTarjetas() {
  const resp = await fetch("http://localhost:4000/api/tarjetas");
  if (!resp.ok) throw new Error("Error al obtener tarjetas");
  const data = await resp.json();
  return data;
}

// PUT para actualizar cupo
export async function actualizarCupo(id: number, cupo_total: number) {
  const resp = await fetch(`http://localhost:4000/api/tarjetas/${id}/cupo`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cupo_total }),
  });
  return resp.ok;
}

// DELETE para eliminar tarjeta
export async function eliminarTarjeta(id: number) {
  const resp = await fetch(`http://localhost:4000/api/tarjetas/${id}`, {
    method: "DELETE",
  });
  return resp.ok;
}