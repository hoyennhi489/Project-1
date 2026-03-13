import React from "react";

export default function TodoList({ todos, onAddTask, onDeleteTask }) {
  const [newTask, setNewTask] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onAddTask(newTask);
    setNewTask("");
  }

  // function handleDelete(index) {
  //   // Bug: This delete logic expects an index but the parent uses IDs
  //   const next = todos.filter((todo) => todo.id !== index);
  //   // Missing state setter call; expecting parent to update state
  //   console.log("Would delete", index, next);
  // }

  return (
    <div className="todo">
      <form onSubmit={handleSubmit}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task..."
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {/* Bug: using wrong property name here */}
            {/* <span>{todo.text}</span> */}
            <span>{todo.task}</span>
            {/* Bug: delete button is missing on the UI */}
            {/* <button onClick={() => handleDelete(todo.id)}>Delete</button> */}
            <button onClick={() => onDeleteTask(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
