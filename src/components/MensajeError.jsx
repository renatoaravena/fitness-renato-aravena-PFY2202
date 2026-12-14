function MensajeError({ mensaje }) {
  return (
    <div className="error" role="alert">
      <strong>Error:</strong> {mensaje}
    </div>
  );
}

export default MensajeError;
