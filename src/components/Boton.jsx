function Boton({ texto, onClick, variante = "primario" }) {
  return (
    <button
      className={`btn btn-${variante}`}
      onClick={onClick}
    >
      {texto}
    </button>
  );
}

export default Boton;