import { useState, useEffect } from "react";
import Formulario from "./components/Formulario";
import ListaNotas from "./components/ListaNotas";

function App() {
  const [notas, setNotas] = useState([]);

  useEffect(() => {
    const datos = localStorage.getItem("notas");
    if (datos) {
      setNotas(JSON.parse(datos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notas", JSON.stringify(notas));
  }, [notas]);

  const agregarNota = (nota) => {
    setNotas([...notas, nota]);
  };

  const eliminarNota = (id) => {
    setNotas(notas.filter((n) => n.id !== id));
  };

  return (
    <div>
      <h1>Sticky Notes</h1>
      <Formulario agregarNota={agregarNota} />
      <ListaNotas notas={notas} eliminarNota={eliminarNota} />
    </div>
  );
}

export default App;
