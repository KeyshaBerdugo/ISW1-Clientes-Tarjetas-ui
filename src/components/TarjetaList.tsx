import { useEffect, useState } from "react";
import { getTarjetas, actualizarCupo, eliminarTarjeta } from "../services/tarjetaService";
import "./TarjetaList.scss";

export default function TarjetaList() {
  const [tarjetas, setTarjetas] = useState<any[]>([]);

  useEffect(() => {
    cargarTarjetas();
  }, []);

  const cargarTarjetas = () => {
    getTarjetas().then(setTarjetas).catch(console.error);
  };

  const handleEliminar = async (id: number) => {
    if (window.confirm("¿Marcar tarjeta como INACTIVA?")) {
      const ok = await eliminarTarjeta(id);
      if (ok) {
        alert("Tarjeta marcada como INACTIVA");
        cargarTarjetas();
      } else {
        alert("Error al cambiar estado");
      }
    }
  };

  const handleEditar = async (id: number) => {
    const nuevoCupo = prompt("Ingrese nuevo cupo total:");
    if (nuevoCupo && Number(nuevoCupo) > 0) {
      const ok = await actualizarCupo(id, Number(nuevoCupo));
      if (ok) {
        alert("Cupo actualizado");
        cargarTarjetas();
      } else {
        alert("Error actualizando cupo");
      }
    }
  };

  return (
    <div className="card-grid">
      {tarjetas.map((t) => (
        <div
          key={t.id_tarjeta}
          className={`card tarjeta-card ${t.estado === "INACTIVO" ? "inactivo" : ""}`}
        >
          <h3>{t.numero_card}</h3>
          <p><strong>Franquicia:</strong> {t.franquicia}</p>
          <p><strong>Fecha vencimiento:</strong> {t.fecha_vencimiento}</p>
          <p><strong>Cupo total:</strong> {t.cupo_total}</p>
          <p><strong>Cupo disponible:</strong> {t.cupo_disponible}</p>
          <p><strong>Estado:</strong> {t.estado}</p>
          <div className="actions">
            {t.estado === "ACTIVO" && (
              <>
                <button onClick={() => handleEditar(t.id_tarjeta)}>Editar</button>
                <button onClick={() => handleEliminar(t.id_tarjeta)}>Eliminar</button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}