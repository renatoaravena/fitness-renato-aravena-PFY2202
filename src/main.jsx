import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import App from './App';
import { crearCliente } from './graphql/client';
import { PlanProvider } from './context/PlanContext';
import { worker } from './mocks/browser';
import './index.css';

async function iniciar() {
  // Se espera a que el mock (MSW) esté activo antes de mostrar la app.
  // BASE_URL hace que el service worker se encuentre también en GitHub Pages.
  try {
    await worker.start({
      serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
      onUnhandledRequest: 'bypass',
    });
  } catch (error) {
    // Si el navegador no permite el mock, la app se muestra igual con sus mensajes de error
    // eslint-disable-next-line no-console
    console.error('No se pudo iniciar el backend mock (MSW):', error);
  }

  // HashRouter (rutas con #) evita el error 404 de GitHub Pages al recargar una página
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={crearCliente()}>
        <PlanProvider>
          <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <App />
          </HashRouter>
        </PlanProvider>
      </ApolloProvider>
    </StrictMode>
  );
}

iniciar();
