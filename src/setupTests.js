import '@testing-library/jest-dom';
import { server } from './mocks/server';

// MSW responde todas las peticiones de las pruebas
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  localStorage.clear();
});
afterAll(() => server.close());
