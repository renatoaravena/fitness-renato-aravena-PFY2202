import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderizar } from '../test-utils';
import EntrenamientoDetalle from './EntrenamientoDetalle';

// La página lee el id desde la URL, por eso se renderiza dentro de su ruta
function renderizarDetalle(id) {
  renderizar(
    <Routes>
      <Route path="/entrenamientos/:id" element={<EntrenamientoDetalle />} />
    </Routes>,
    { ruta: `/entrenamientos/${id}` }
  );
}

describe('Página EntrenamientoDetalle', () => {
  test('muestra un mensaje mientras carga', () => {
    renderizarDetalle('2');
    expect(screen.getByText('Cargando detalle...')).toBeInTheDocument();
  });

  test('muestra el detalle que entrega la API GraphQL', async () => {
    renderizarDetalle('2');

    expect(
      await screen.findByRole('heading', { name: 'Fuerza tren superior' })
    ).toBeInTheDocument();
    expect(screen.getByText('Calorías quemadas: 350 kcal')).toBeInTheDocument();
    expect(screen.getByText('Duración: 45 min')).toBeInTheDocument();

    // 1 fila de encabezado + 4 ejercicios
    expect(screen.getAllByRole('row')).toHaveLength(5);
    expect(screen.getByRole('cell', { name: 'Flexiones de brazos' })).toBeInTheDocument();
  });

  test('agrega y quita el entrenamiento del plan', async () => {
    const usuario = userEvent.setup();
    renderizarDetalle('2');

    await usuario.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }));
    expect(JSON.parse(localStorage.getItem('mi-plan'))[0].titulo).toBe('Fuerza tren superior');

    await usuario.click(screen.getByRole('button', { name: 'Quitar de mi plan' }));
    expect(screen.getByRole('button', { name: 'Agregar a mi plan' })).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('mi-plan'))).toEqual([]);
  });

  test('muestra un error si el entrenamiento no existe', async () => {
    renderizarDetalle('999');

    expect(await screen.findByRole('alert')).toHaveTextContent('El entrenamiento no existe.');
  });

  test('muestra un error si el servidor GraphQL falla', async () => {
    server.use(graphql.query('ObtenerEntrenamiento', () => HttpResponse.error()));
    renderizarDetalle('2');

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
