import { Link } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import { calcularProgreso, formatearDuracion } from '../utils/formato';

function MiPlan() {
  const { plan, quitar, alternarCompletado } = usePlan();

  if (plan.length === 0) {
    return (
      <section>
        <h1>Mi plan</h1>
        <p>Aún no agregas entrenamientos a tu plan.</p>
        <Link to="/entrenamientos" className="boton">
          Buscar entrenamientos
        </Link>
      </section>
    );
  }

  const completados = plan.filter((e) => e.completado).length;
  const progreso = calcularProgreso(plan);

  return (
    <section>
      <h1>Mi plan</h1>
      <p>
        {completados} de {plan.length} completados ({progreso}%)
      </p>
      <progress value={progreso} max="100" aria-label="Progreso del plan" />

      <ul className="plan">
        {plan.map((e) => (
          <li key={e.id} data-testid="plan-item" className={e.completado ? 'completado' : ''}>
            <label>
              <input
                type="checkbox"
                checked={e.completado}
                onChange={() => alternarCompletado(e.id)}
              />
              <Link to={`/entrenamientos/${e.id}`}>{e.titulo}</Link>
            </label>
            <span>
              {e.categoria} · {formatearDuracion(e.duracion)}
            </span>
            <button type="button" className="boton-secundario" onClick={() => quitar(e.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MiPlan;
