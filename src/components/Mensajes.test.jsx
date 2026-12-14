import { render, screen } from '@testing-library/react';
import Cargando from './Cargando';
import MensajeError from './MensajeError';

describe('Cargando', () => {
  test('muestra un mensaje por defecto', () => {
    render(<Cargando />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');
  });

  test('muestra el mensaje recibido', () => {
    render(<Cargando mensaje="Cargando detalle..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalle...');
  });
});

describe('MensajeError', () => {
  test('muestra el error como alerta', () => {
    render(<MensajeError mensaje="Algo falló" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Error: Algo falló');
  });
});
