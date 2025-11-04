import { useState } from "react";
import "./form.css";

function Form({ onAdd }) {
  const [tarefa, setTarefa] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tarefa.trim() === "") return;
    onAdd(tarefa);
    setTarefa("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}

export default Form;
