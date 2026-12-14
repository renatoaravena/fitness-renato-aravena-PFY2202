import { Link, NavLink } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';

function Navbar() {
  const { plan } = usePlan();

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Fitness Renato
      </Link>
      <nav aria-label="Principal">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/entrenamientos">Entrenamientos</NavLink>
        <NavLink to="/mi-plan">Mi plan ({plan.length})</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
