import ClienteForm from "../components/ClienteForm";
import ClienteList from "../components/ClienteList";

export default function ClientesPage() {
  return (
    <div>
      <h2>Registrar Cliente</h2>
      <ClienteForm />

      <h2 style={{ marginTop: 20 }}>Lista de Clientes</h2>
      <ClienteList />
    </div>
  );
}
