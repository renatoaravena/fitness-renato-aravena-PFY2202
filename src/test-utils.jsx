import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { crearCliente } from './graphql/client';
import { PlanProvider } from './context/PlanContext';

// Renderiza con los mismos proveedores que main.jsx, partiendo en la ruta indicada
export function renderizar(ui, { ruta = '/' } = {}) {
  return render(
    <ApolloProvider client={crearCliente()}>
      <PlanProvider>
        <MemoryRouter
          initialEntries={[ruta]}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          {ui}
        </MemoryRouter>
      </PlanProvider>
    </ApolloProvider>
  );
}
