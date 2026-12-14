function Cargando({ mensaje = 'Cargando...' }) {
  return (
    <p className="cargando" role="status">
      {mensaje}
    </p>
  );
}

export default Cargando;
