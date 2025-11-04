import "./list.css";

function List({ tarefas, onRemove }) {
  return (
    <ul className="list-container">
      {tarefas.map((tarefa, index) => (
        <li key={index}>
          {tarefa}
          <button onClick={() => onRemove(index)}>Remover</button>
        </li>
      ))}
    </ul>
  );
}

export default List;
