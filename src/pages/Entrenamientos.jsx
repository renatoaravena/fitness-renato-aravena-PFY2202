import { useEffect, useState } from 'react';
import { obtenerEntrenamientos } from '../services/api';
import { filtrarPorCategoria, obtenerCategorias } from '../utils/formato';
import EntrenamientoCard from '../components/EntrenamientoCard';
import Cargando from '../components/Cargando';
import MensajeError from '../components/MensajeError';

function Entrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  useEffect(() => {
    obtenerEntrenamientos()
      .then(setEntrenamientos)
      .catch(() => setError('No se pudieron cargar los entrenamientos.'))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <Cargando mensaje="Cargando entrenamientos..." />;
  if (error) return <MensajeError mensaje={error} />;

  const categorias = ['Todas', ...obtenerCategorias(entrenamientos)];
  const visibles = filtrarPorCategoria(entrenamientos, categoria);

  return (
    <section>
      <h1>Entrenamientos</h1>

      <label className="filtro">
        Categoría
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          {categorias.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>

      <div className="grilla">
        {visibles.map((e) => (
          <EntrenamientoCard key={e.id} entrenamiento={e} />
        ))}
      </div>
    </section>
  );
}

export default Entrenamientos;
