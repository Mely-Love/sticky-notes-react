import { useState } from "react";

function Formulario({ agregarNota }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [importante, setImportante] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (descripcion.trim() === "") {
      alert("La descripción es obligatoria");
      return;
    }

    agregarNota({
      id: Date.now(),
      titulo,
      descripcion,
      importante
    });

    setTitulo("");
    setDescripcion("");
    setImportante(false);
  };

  return (
<form onSubmit={handleSubmit} className="formulario">
      <input
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <input
        placeholder="Descripción (obligatoria)"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <label>
        Importante
        <input
          type="checkbox"
          checked={importante}
          onChange={(e) => setImportante(e.target.checked)}
        />
      </label>

      <button>Agregar</button>
    </form>
  );
}

export default Formulario;
