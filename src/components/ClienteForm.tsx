import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { crearCliente } from "../services/clienteService";
import "./ClienteForm.scss";

export default function ClienteForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    identificacion: "",
    nombre_completo: "",
    email: "",
  });

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async () => {
    if (!form.identificacion || !form.nombre_completo) {
      alert("Complete los campos obligatorios");
      return;
    }

    const resp = await crearCliente(form);
    if (resp.ok) {
      alert("Cliente registrado correctamente");
      setForm({ identificacion: "", nombre_completo: "", email: "" });
    } else {
      const data = await resp.json();
      alert("Error: " + data.message);
    }
  };

  return (
    <div className="cliente-form-page">
      <div className="form-container">
        <h2>Registrar Cliente</h2>
        <input
          name="identificacion"
          placeholder="Identificación"
          value={form.identificacion}
          onChange={handleChange}
        />
        <input
          name="nombre_completo"
          placeholder="Nombre completo"
          value={form.nombre_completo}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={handleChange}
        />

        <button className="btn-registrar" onClick={enviar}>
          Registrar Cliente
        </button>
        <button className="btn-volver" onClick={() => navigate("/")}>
          Volver
        </button>
      </div>
    </div>
  );
}
