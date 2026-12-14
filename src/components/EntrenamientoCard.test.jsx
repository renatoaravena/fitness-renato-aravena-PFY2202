import { screen } from '@testing-library/react';
import { renderizar } from '../test-utils';
import EntrenamientoCard from './EntrenamientoCard';

const entrenamiento = {
  id: '4',
  titulo: 'HIIT express',
  duracion: 20,
  categoria: 'HIIT',
  nivel: 'Avanzado',
};

describe('EntrenamientoCard', () => {
  test('muestra título, categoría, duración y nivel', () => {
    renderizar(<EntrenamientoCard entrenamiento={entrenamiento} />);

    expect(screen.getByRole('heading', { name: 'HIIT express' })).toBeInTheDocument();
    expect(screen.getByText('HIIT')).toBeInTheDocument();
    expect(screen.getByText('20 min · Avanzado')).toBeInTheDocument();
  });

  test('tiene un enlace al detalle del entrenamiento', () => {
    renderizar(<EntrenamientoCard entrenamiento={entrenamiento} />);

    expect(screen.getByRole('link', { name: /ver detalle/i })).toHaveAttribute(
      'href',
      '/entrenamientos/4'
    );
  });
});
