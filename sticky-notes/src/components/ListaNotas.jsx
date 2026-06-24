import Nota from "./Nota";

function ListaNotas({ notas, eliminarNota }) {
  return (
    <div className="notas">
      {notas.map((nota) => (
        <Nota
          key={nota.id}
          nota={nota}
          eliminarNota={eliminarNota}
        />
      ))}
    </div>
  );
}

export default ListaNotas;