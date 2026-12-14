import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Mock usado en el navegador (npm run dev y Cypress)
export const worker = setupWorker(...handlers);
