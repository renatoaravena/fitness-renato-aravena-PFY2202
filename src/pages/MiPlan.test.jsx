import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../test-utils';
import MiPlan from './MiPlan';

const planGuardado = [
  { id: '1', titulo: 'Carrera continua', duracion: 30, categoria: 'Cardio', completado: false },
  { id: '6', titulo: 'Bicicleta estática', duracion: 60, categoria: 'Cardio', completado: true },
];

describe('Página MiPlan', () => {
  test('muestra un mensaje cuando el plan está vacío', () => {
    renderizar(<MiPlan />);

    expect(screen.getByText('Aún no agregas entrenamientos a tu plan.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Buscar entrenamientos' })).toBeInTheDocument();
  });

  describe('con entrenamientos guardados', () => {
    beforeEach(() => {
      localStorage.setItem('mi-plan', JSON.stringify(planGuardado));
    });

    test('lista los entrenamientos y el progreso', () => {
      renderizar(<MiPlan />);

      expect(screen.getAllByTestId('plan-item')).toHaveLength(2);
      expect(screen.getByText('1 de 2 completados (50%)')).toBeInTheDocument();
      expect(screen.getByText('Cardio · 1 h')).toBeInTheDocument();
    });

    test('marcar un entrenamiento actualiza el progreso', async () => {
      const usuario = userEvent.setup();
      renderizar(<MiPlan />);

      await usuario.click(screen.getByRole('checkbox', { name: 'Carrera continua' }));

      expect(screen.getByRole('checkbox', { name: 'Carrera continua' })).toBeChecked();
      expect(screen.getByText('2 de 2 completados (100%)')).toBeInTheDocument();
    });

    test('quitar un entrenamiento lo saca de la lista', async () => {
      const usuario = userEvent.setup();
      renderizar(<MiPlan />);

      const primero = screen.getAllByTestId('plan-item')[0];
      await usuario.click(within(primero).getByRole('button', { name: 'Quitar' }));

      expect(screen.getAllByTestId('plan-item')).toHaveLength(1);
      expect(screen.queryByText('Carrera continua')).not.toBeInTheDocument();
    });
  });
});
