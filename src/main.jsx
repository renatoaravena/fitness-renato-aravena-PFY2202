import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import App from './App';
import { crearCliente } from './graphql/client';
import { PlanProvider } from './context/PlanContext';
import { worker } from './mocks/browser';
import './index.css';

// Se espera a que el mock (MSW) esté activo antes de mostrar la app
worker.start({ onUnhandledRequest: 'bypass' }).then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={crearCliente()}>
        <PlanProvider>
          <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <App />
          </BrowserRouter>
        </PlanProvider>
      </ApolloProvider>
    </StrictMode>
  );
});
