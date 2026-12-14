import { Link } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';

function Home() {
  const { plan } = usePlan();

  return (
    <section className="portada">
      <h1>Fitness Renato</h1>
      <p>Revisa los entrenamientos disponibles, conoce sus ejercicios y arma tu propio plan.</p>
      <p>Tienes {plan.length} entrenamiento(s) en tu plan.</p>
      <Link to="/entrenamientos" className="boton">
        Ver entrenamientos
      </Link>
    </section>
  );
}

export default Home;
