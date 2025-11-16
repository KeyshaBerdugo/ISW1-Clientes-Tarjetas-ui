import { useNavigate } from "react-router-dom";
import ClienteList from "../components/ClienteList";
import TarjetaList from "../components/TarjetaList";
import "./HomePage.scss";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1 className="dashboard-title"></h1>

      <div className="dashboard-buttons">
        <button onClick={() => navigate("/clientes/registrar")}>
          Registrar Cliente
        </button>
        <button onClick={() => navigate("/tarjetas/registrar")}>
          Registrar Tarjeta
        </button>
      </div>

      <div className="list-section">
        <h2>Lista de Clientes</h2>
        <ClienteList />
      </div>

      <div className="list-section">
        <h2>Lista de Tarjetas</h2>
        <TarjetaList />
      </div>
    </div>
  );
}
