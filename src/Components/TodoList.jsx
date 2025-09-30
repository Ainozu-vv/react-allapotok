import { useState } from "react";

const TodoList = () => {
 const [todos, setTodos] = useState(["Tanulás", "Sport"]);

  const addTodo = () => {
    setTodos([...todos, `Új feladat ${todos.length + 1}`]);
  };

  return (
    <div>
      <ul>
        {todos.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
      <button onClick={addTodo}>Új feladat</button>
    </div>
  );
}
export default TodoList