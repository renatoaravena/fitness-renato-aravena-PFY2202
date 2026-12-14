import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from './test-utils';
import App from './App';

// Pruebas de integración: recorren varias páginas juntas
describe('App', () => {
  test('muestra la página de inicio', () => {
    renderizar(<App />);

    expect(screen.getByRole('heading', { name: 'Fitness Renato' })).toBeInTheDocument();
    expect(screen.getByText('Tienes 0 entrenamiento(s) en tu plan.')).toBeInTheDocument();
  });

  test('muestra la página 404 en una ruta que no existe', () => {
    renderizar(<App />, { ruta: '/ruta-inexistente' });

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });

  test('flujo completo: ver lista, abrir detalle, agregar al plan y completarlo', async () => {
    const usuario = userEvent.setup();
    renderizar(<App />);

    await usuario.click(screen.getByRole('link', { name: 'Ver entrenamientos' }));
    const tarjetas = await screen.findAllByTestId('entrenamiento-card');
    expect(tarjetas).toHaveLength(6);

    // Abre el detalle de "HIIT express"
    await usuario.click(screen.getAllByRole('link', { name: 'Ver detalle' })[3]);
    expect(await screen.findByRole('heading', { name: 'HIIT express' })).toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    expect(screen.getByRole('link', { name: 'Mi plan (1)' })).toBeInTheDocument();

    await usuario.click(screen.getByRole('link', { name: 'Mi plan (1)' }));
    await usuario.click(screen.getByRole('checkbox', { name: 'HIIT express' }));
    expect(screen.getByText('1 de 1 completados (100%)')).toBeInTheDocument();
  });
});
