import { act, renderHook } from '@testing-library/react';
import { PlanProvider, usePlan } from './PlanContext';

const entrenamiento = { id: '1', titulo: 'Carrera continua', duracion: 30, categoria: 'Cardio' };

function usarPlan() {
  return renderHook(() => usePlan(), { wrapper: PlanProvider });
}

describe('PlanContext', () => {
  test('el plan parte vacío', () => {
    const { result } = usarPlan();
    expect(result.current.plan).toEqual([]);
  });

  test('agrega un entrenamiento sin completar y lo guarda en localStorage', () => {
    const { result } = usarPlan();

    act(() => result.current.agregar(entrenamiento));

    expect(result.current.estaEnPlan('1')).toBe(true);
    expect(result.current.plan[0].completado).toBe(false);
    expect(JSON.parse(localStorage.getItem('mi-plan'))).toHaveLength(1);
  });

  test('marca y desmarca un entrenamiento como completado', () => {
    const { result } = usarPlan();
    act(() => result.current.agregar(entrenamiento));

    act(() => result.current.alternarCompletado('1'));
    expect(result.current.plan[0].completado).toBe(true);

    act(() => result.current.alternarCompletado('1'));
    expect(result.current.plan[0].completado).toBe(false);
  });

  test('quita un entrenamiento del plan', () => {
    const { result } = usarPlan();
    act(() => result.current.agregar(entrenamiento));

    act(() => result.current.quitar('1'));

    expect(result.current.estaEnPlan('1')).toBe(false);
  });

  test('carga el plan guardado previamente', () => {
    localStorage.setItem('mi-plan', JSON.stringify([{ ...entrenamiento, completado: true }]));
    const { result } = usarPlan();

    expect(result.current.plan).toHaveLength(1);
  });

  test('si lo guardado no es JSON válido parte con el plan vacío', () => {
    localStorage.setItem('mi-plan', 'no-es-json');
    const { result } = usarPlan();

    expect(result.current.plan).toEqual([]);
  });
});
