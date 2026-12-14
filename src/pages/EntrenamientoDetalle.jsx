import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { OBTENER_ENTRENAMIENTO } from '../graphql/queries';
import { usePlan } from '../context/PlanContext';
import { formatearDuracion } from '../utils/formato';
import Cargando from '../components/Cargando';
import MensajeError from '../components/MensajeError';

function EntrenamientoDetalle() {
  const { id } = useParams();
  const { data, loading, error } = useQuery(OBTENER_ENTRENAMIENTO, { variables: { id } });
  const { estaEnPlan, agregar, quitar } = usePlan();

  if (loading) return <Cargando mensaje="Cargando detalle..." />;
  if (error) return <MensajeError mensaje={error.message} />;

  const entrenamiento = data.entrenamiento;
  const enPlan = estaEnPlan(entrenamiento.id);

  return (
    <section>
      <Link to="/entrenamientos">← Volver a entrenamientos</Link>

      <h1>{entrenamiento.titulo}</h1>
      <p>{entrenamiento.descripcion}</p>

      <ul className="datos">
        <li>Categoría: {entrenamiento.categoria}</li>
        <li>Nivel: {entrenamiento.nivel}</li>
        <li>Duración: {formatearDuracion(entrenamiento.duracion)}</li>
        <li>Calorías quemadas: {entrenamiento.calorias} kcal</li>
      </ul>

      <h2>Ejercicios</h2>
      <table>
        <thead>
          <tr>
            <th>Ejercicio</th>
            <th>Series</th>
            <th>Repeticiones</th>
          </tr>
        </thead>
        <tbody>
          {entrenamiento.ejercicios.map((ejercicio) => (
            <tr key={ejercicio.nombre}>
              <td>{ejercicio.nombre}</td>
              <td>{ejercicio.series}</td>
              <td>{ejercicio.repeticiones}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        type="button"
        className="boton"
        onClick={() => (enPlan ? quitar(entrenamiento.id) : agregar(entrenamiento))}
      >
        {enPlan ? 'Quitar de mi plan' : 'Agregar a mi plan'}
      </button>
    </section>
  );
}

export default EntrenamientoDetalle;
