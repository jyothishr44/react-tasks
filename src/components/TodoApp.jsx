import { useState } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <>
      <input value={task} onChange={(e) => setTask(e.target.value)} />

      <button onClick={addTask}>Add</button>

      {todos.map((todo, index) => (
        <div key={index}>
          {todo}
          <button onClick={() => deleteTask(index)}>Delete</button>
        </div>
      ))}
    </>
  );
}
