import { gql } from '@apollo/client';

export const OBTENER_ENTRENAMIENTO = gql`
  query ObtenerEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      titulo
      duracion
      categoria
      nivel
      descripcion
      calorias
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`;
