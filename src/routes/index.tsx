import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppContainer from "../components/AppContainer";
import HomePage from "../pages/HomePage";
import ClientesPage from "../pages/ClientePage";
import TarjetasPage from "../pages/TarjetasPage";
import ClienteFormPage from "../pages/ClientesFormPage";
import TarjetaFormPage from "../pages/TarjetaFormPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AppContainer>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Listados */}
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/tarjetas" element={<TarjetasPage />} />

          {/* Formularios */}
          <Route path="/clientes/registrar" element={<ClienteFormPage />} />
          <Route path="/tarjetas/registrar" element={<TarjetaFormPage />} />
        </Routes>
      </AppContainer>
    </BrowserRouter>
  );
}
