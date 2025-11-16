import TarjetaForm from "../components/TarjetaForm";
import TarjetaList from "../components/TarjetaList";

export default function TarjetasPage() {
  return (
    <div>
      <h2>Registrar Tarjeta</h2>
      <TarjetaForm />

      <h2 style={{ marginTop: 20 }}>Lista de Tarjetas</h2>
      <TarjetaList />
    </div>
  );
}
