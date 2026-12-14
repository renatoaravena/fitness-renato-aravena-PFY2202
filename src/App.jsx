import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Entrenamientos from './pages/Entrenamientos';
import EntrenamientoDetalle from './pages/EntrenamientoDetalle';
import MiPlan from './pages/MiPlan';
import NotFound from './pages/NotFound';

function App() {
  return (
    <>
      <Navbar />
      <main className="contenido">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/entrenamientos" element={<Entrenamientos />} />
          <Route path="/entrenamientos/:id" element={<EntrenamientoDetalle />} />
          <Route path="/mi-plan" element={<MiPlan />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
