import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [todos, setTodos] = useState([]);

  function fetchTodos() {
    axios.get("https://jsonplaceholder.typicode.com/todos")
      .then((res) => {
        setTodos(res.data)
        console.log(res.data);
      })
  }

  useEffect(fetchTodos, []);


  return (
    <div>
      <button onClick={fetchTodos}>Carica Todos</button>
      <h3>
        Hai al momento una lista di {todos.length} elementi
      </h3>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.userId} - {todo.title} - {todo.completed ? 'completato' : 'non completato'}
          </li>
        ))}
      </ul>
    </div>
  );
}
