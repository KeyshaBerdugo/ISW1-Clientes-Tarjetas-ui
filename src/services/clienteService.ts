export const getClientes = async () => {
  const resp = await fetch("http://localhost:4000/api/clientes");
  return await resp.json();
};

export const crearCliente = async (data: any) => {
  const resp = await fetch("http://localhost:4000/api/clientes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return resp;
};

export async function eliminarCliente(id: number) {
  const resp = await fetch(`http://localhost:4000/api/clientes/${id}`, {
    method: "DELETE"
  });
  if (!resp.ok) throw new Error("Error eliminando cliente");
  return resp.json();
}

export async function actualizarCliente(id: number, data: { nombre_completo: string; email?: string }) {
  const resp = await fetch(`http://localhost:4000/api/clientes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!resp.ok) throw new Error("Error actualizando cliente");
  return resp.json();
}