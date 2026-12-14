import { screen } from '@testing-library/react';
import { renderizar } from '../test-utils';
import Navbar from './Navbar';

describe('Navbar', () => {
  test('muestra los enlaces principales', () => {
    renderizar(<Navbar />);

    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Entrenamientos' })).toHaveAttribute(
      'href',
      '/entrenamientos'
    );
    expect(screen.getByRole('link', { name: 'Mi plan (0)' })).toHaveAttribute('href', '/mi-plan');
  });

  test('marca como activo el enlace de la ruta actual', () => {
    renderizar(<Navbar />, { ruta: '/entrenamientos' });

    expect(screen.getByRole('link', { name: 'Entrenamientos' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveClass('active');
  });

  test('muestra la cantidad de entrenamientos guardados en el plan', () => {
    localStorage.setItem('mi-plan', JSON.stringify([{ id: '1' }, { id: '2' }]));
    renderizar(<Navbar />);

    expect(screen.getByRole('link', { name: 'Mi plan (2)' })).toBeInTheDocument();
  });
});
