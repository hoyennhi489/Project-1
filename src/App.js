import React, { useState } from "react";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, task: "Buy groceries" },
    { id: 2, task: "Finish homework" }
  ]);

  function handleAddTask(task) {
    const newTodo = {
      id: Date.now,
      task
    };

    // Bug: using wrong setter name here
    setTodo([...todos, newTodo]);
  }

  return (
    <div className="App">
      <h1>My Task List</h1>
      <TodoList todos={todos} onAddTask={handleAddTask} />
      <footer>
        <p>Tip: Click a task to mark it done.</p>
      </footer>
    </div>
  );
}

export default App;
