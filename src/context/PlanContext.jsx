import { createContext, useContext, useEffect, useState } from 'react';

const PlanContext = createContext(null);
const CLAVE = 'mi-plan';

function leerPlanGuardado() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch {
    return [];
  }
}

// Plan de entrenamientos del usuario, guardado en localStorage
export function PlanProvider({ children }) {
  const [plan, setPlan] = useState(leerPlanGuardado);

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(plan));
  }, [plan]);

  const agregar = ({ id, titulo, duracion, categoria }) => {
    setPlan((actual) => [...actual, { id, titulo, duracion, categoria, completado: false }]);
  };

  const quitar = (id) => {
    setPlan((actual) => actual.filter((e) => e.id !== id));
  };

  const alternarCompletado = (id) => {
    setPlan((actual) =>
      actual.map((e) => (e.id === id ? { ...e, completado: !e.completado } : e))
    );
  };

  const estaEnPlan = (id) => plan.some((e) => e.id === id);

  return (
    <PlanContext.Provider value={{ plan, agregar, quitar, alternarCompletado, estaEnPlan }}>
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  return useContext(PlanContext);
}
