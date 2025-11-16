import { useEffect, useState } from "react";
import { eliminarCliente, actualizarCliente } from "../services/clienteService";
import "./ClienteList.scss";

export default function ClienteList() {
  const [clientes, setClientes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState({ nombre_completo: "", email: "" });

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = () => {
    setLoading(true);
    fetch("http://localhost:4000/api/clientes")
      .then((res) => res.json())
      .then((data) => setClientes(data))
      .catch((err) => console.error("Error cargando clientes:", err))
      .finally(() => setLoading(false));
  };

  const handleEliminar = async (id: number) => {
    if (!confirm("¿Seguro que deseas eliminar este cliente?")) return;
    try {
      await eliminarCliente(id);
      alert("Cliente eliminado");
      cargarClientes();
    } catch (err: any) {
      alert("Error: " + err.message);
    }
  };

  const handleEditar = (cliente: any) => {
    setEditId(cliente.id_cliente);
    setEditData({ nombre_completo: cliente.nombre_completo, email: cliente.email || "" });
  };

  const handleGuardar = async () => {
    try {
      await actualizarCliente(editId!, editData);
      alert("Cliente actualizado");
      setEditId(null);
      cargarClientes();
    } catch (err: any) {
      alert("Error: " + err.message);
    }
  };

  if (loading) return <p>Cargando clientes...</p>;

  return (
    <div className="card-grid">
      {clientes.map((c) => (
        <div
          key={c.id_cliente}
          className={`card ${c.estado === "INACTIVO" ? "inactivo" : ""}`}
        >
          {editId === c.id_cliente ? (
            <>
              <input
                value={editData.nombre_completo}
                onChange={(e) => setEditData({ ...editData, nombre_completo: e.target.value })}
              />
              <input
                value={editData.email}
                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
              />
              <button onClick={handleGuardar}>Guardar</button>
              <button onClick={() => setEditId(null)}>Cancelar</button>
            </>
          ) : (
            <>
              <h3>{c.nombre_completo}</h3>
              <p><strong>ID:</strong> {c.identificacion}</p>
              <p><strong>Email:</strong> {c.email || "Sin correo"}</p>
              <p><strong>Estado:</strong> {c.estado}</p>
              <p><strong>Tarjetas:</strong> {c.tarjetas?.length ? c.tarjetas.map((t: any) => t.numero_card).join(", ") : "Sin tarjetas"}</p>
              <div className="actions">
                {c.estado === "ACTIVO" && (
                  <>
                    <button className="edit" onClick={() => handleEditar(c)}>Editar</button>
                    <button className="delete" onClick={() => handleEliminar(c.id_cliente)}>Eliminar</button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}