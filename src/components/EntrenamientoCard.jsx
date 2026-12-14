import { Link } from 'react-router-dom';
import { formatearDuracion } from '../utils/formato';

function EntrenamientoCard({ entrenamiento }) {
  const { id, titulo, duracion, categoria, nivel } = entrenamiento;

  return (
    <article className="tarjeta" data-testid="entrenamiento-card">
      <span className="etiqueta">{categoria}</span>
      <h2>{titulo}</h2>
      <p>
        {formatearDuracion(duracion)} · {nivel}
      </p>
      <Link to={`/entrenamientos/${id}`} className="boton">
        Ver detalle
      </Link>
    </article>
  );
}

export default EntrenamientoCard;
