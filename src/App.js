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
      id: Date.now(),
     // Bug: using wrong property name here
     // task
      task: task
    };

    // Bug: using wrong setter name here
    // setTodo([...todos, newTodo]);
    setTodos([...todos, newTodo]);
  }

  function handleDelete(id) {
    const next = todos.filter((todo) => todo.id !== id);
    setTodos(next);
    console.log("Would delete", id, next);
  }

  return (
    <div className="App">
      <h1>My Task List</h1>
      {/* Bug: onDeleteTask prop is missing here */}
      {/* <TodoList todos={todos} onAddTask={handleAddTask} /> */}
      <TodoList todos={todos} onAddTask={handleAddTask} onDeleteTask={handleDelete} />
      <footer>
        <p>Tip: Click a task to mark it done.</p>
      </footer>
    </div>
  );
}

export default App;
