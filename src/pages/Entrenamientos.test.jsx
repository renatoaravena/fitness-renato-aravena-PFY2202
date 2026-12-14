import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizar } from '../test-utils';
import Entrenamientos from './Entrenamientos';

describe('Página Entrenamientos', () => {
  test('muestra un mensaje mientras carga', () => {
    renderizar(<Entrenamientos />);
    expect(screen.getByText('Cargando entrenamientos...')).toBeInTheDocument();
  });

  test('lista los entrenamientos que entrega la API REST', async () => {
    renderizar(<Entrenamientos />);

    expect(await screen.findAllByTestId('entrenamiento-card')).toHaveLength(6);
    expect(screen.getByText('Carrera continua')).toBeInTheDocument();
    expect(screen.getByText('HIIT express')).toBeInTheDocument();
  });

  test('filtra los entrenamientos por categoría', async () => {
    const usuario = userEvent.setup();
    renderizar(<Entrenamientos />);

    await usuario.selectOptions(await screen.findByLabelText('Categoría'), 'Fuerza');

    const tarjetas = screen.getAllByTestId('entrenamiento-card');
    expect(tarjetas).toHaveLength(2);
    expect(screen.getByText('Fuerza tren superior')).toBeInTheDocument();
    expect(screen.queryByText('Carrera continua')).not.toBeInTheDocument();
  });

  test('muestra un error si la API falla', async () => {
    server.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 })));
    renderizar(<Entrenamientos />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudieron cargar los entrenamientos.'
    );
    expect(screen.queryByTestId('entrenamiento-card')).not.toBeInTheDocument();
  });
});
