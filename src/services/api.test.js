import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { obtenerEntrenamientos } from './api';

describe('obtenerEntrenamientos', () => {
  test('devuelve la lista de entrenamientos del mock', async () => {
    const datos = await obtenerEntrenamientos();

    expect(datos).toHaveLength(6);
    expect(datos[0]).toMatchObject({ titulo: 'Carrera continua', categoria: 'Cardio' });
  });

  test('lanza un error si el servidor responde con error', async () => {
    server.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 })));

    await expect(obtenerEntrenamientos()).rejects.toThrow('Error 500');
  });
});
