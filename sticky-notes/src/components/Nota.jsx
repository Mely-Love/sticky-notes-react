function Nota({ nota, eliminarNota }) {
  return (
    <div className={`nota ${nota.importante ? "importante" : "normal"}`}>
      <button onClick={() => eliminarNota(nota.id)}>X</button>

      <h3>{nota.titulo}</h3>
      <p>{nota.descripcion}</p>
    </div>
  );
}

export default Nota;