import { http, graphql, HttpResponse, delay } from 'msw';
import { entrenamientos, detalles } from './data';

export const handlers = [
  // REST: lista de entrenamientos
  http.get('/api/entrenamientos', async () => {
    await delay();
    return HttpResponse.json(entrenamientos);
  }),

  // GraphQL: detalle de un entrenamiento
  graphql.query('ObtenerEntrenamiento', async ({ variables }) => {
    await delay();
    const entrenamiento = entrenamientos.find((e) => e.id === variables.id);

    if (!entrenamiento) {
      return HttpResponse.json({
        errors: [{ message: 'El entrenamiento no existe.' }],
      });
    }

    // Apollo espera __typename en cada objeto para guardarlo en su caché
    const detalle = detalles[entrenamiento.id];
    return HttpResponse.json({
      data: {
        entrenamiento: {
          __typename: 'Entrenamiento',
          ...entrenamiento,
          ...detalle,
          ejercicios: detalle.ejercicios.map((e) => ({ __typename: 'Ejercicio', ...e })),
        },
      },
    });
  }),
];
