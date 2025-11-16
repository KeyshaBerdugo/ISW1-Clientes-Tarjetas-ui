import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { crearTarjeta, getClientes } from "../services/tarjetaService";
import "./TarjetaForm.scss";

export default function TarjetaForm() {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState<any[]>([]);
  const [form, setForm] = useState({
    cliente_id: "",
    numero_card: "",
    fecha_vencimiento: "",
    cupo_total: "",
  });

  useEffect(() => {
    getClientes().then(setClientes);
  }, []);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validar = (): boolean => {
  if (!form.cliente_id) {
    alert("Seleccione un cliente");
    return false;
  }
  if (!form.numero_card) {
    alert("Ingrese número de tarjeta");
    return false;
  }
  // Cambiado: acepta 15 o 16 dígitos
  if (!/^\d{15,16}$/.test(form.numero_card)) {
    alert("Número de tarjeta inválido (15 o 16 dígitos)");
    return false;
  }
  if (!form.fecha_vencimiento) {
    alert("Ingrese fecha de vencimiento");
    return false;
  }
  if (!/^(0[1-9]|1[0-2])\/\d{4}$/.test(form.fecha_vencimiento)) {
    alert("Fecha inválida (MM/YYYY)");
    return false;
  }
  if (!form.cupo_total || Number(form.cupo_total) <= 0) {
    alert("Cupo total inválido");
    return false;
  }
  return true;
};

  const enviar = async () => {
    if (!validar()) return;

    const resp = await crearTarjeta({
      cliente_id: Number(form.cliente_id),
      numero_card: form.numero_card,
      fecha_vencimiento: form.fecha_vencimiento,
      cupo_total: Number(form.cupo_total),
    });

    if (resp.ok) {
      alert("Tarjeta registrada correctamente");
      setForm({ cliente_id: "", numero_card: "", fecha_vencimiento: "", cupo_total: "" });
    } else {
      const data = await resp.json();
      alert("Error: " + data.message);
    }
  };

  return (
    <div className="tarjeta-form-page">
      <div className="form-container">
        <h2>Registrar Tarjeta</h2>

        <select name="cliente_id" value={form.cliente_id} onChange={handleChange}>
          <option value="">Seleccione un cliente</option>
          {clientes.map(c => (
            <option key={c.id_cliente} value={c.id_cliente}>{c.nombre_completo}</option>
          ))}
        </select>

        <input
          name="numero_card"
          placeholder="Número de tarjeta"
          value={form.numero_card}
          onChange={handleChange}
        />
        <input
          name="fecha_vencimiento"
          placeholder="MM/YYYY"
          value={form.fecha_vencimiento}
          onChange={handleChange}
        />
        <input
          name="cupo_total"
          placeholder="Cupo total"
          type="number"
          value={form.cupo_total}
          onChange={handleChange}
        />

        <button className="btn-registrar" onClick={enviar}>
          Registrar Tarjeta
        </button>
        <button className="btn-volver" onClick={() => navigate("/")}>
          Volver
        </button>
      </div>
    </div>
  );
}
