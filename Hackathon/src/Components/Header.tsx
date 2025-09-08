import React, { useState } from "react";
import "./header.scss";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Học Môn Lập Trình C++", completed: true },
    { id: 2, text: "Học Môn React Typescript", completed: false },
  ]);
  const [input, setInput] = useState("");
  const [moveDoneLast, setMoveDoneLast] = useState(false);

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const sortedTodos = moveDoneLast
    ? [...todos].sort((a, b) => Number(a.completed) - Number(b.completed))
    : todos;

  return (
    <div className="todo-container">
      <h1>Todoo List</h1>
      <p>Get things done, one item at a time</p>

      {sortedTodos.map((todo) => (
        <div key={todo.id} className="todo-item">
          <span
            className={todo.completed ? "done" : ""}
            onClick={() => toggleTodo(todo.id)}
          >
            {todo.text}
          </span>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />
          <button onClick={() => deleteTodo(todo.id)}>🗑</button>
        </div>
      ))}
      <div className="switch">
        <span>Move done items at the end?</span>
        <label>
          <input
            type="checkbox"
            checked={moveDoneLast}
            onChange={() => setMoveDoneLast(!moveDoneLast)}
          />
          <div className="slider"></div>
        </label>
      </div>

   
      <div className="todo-input">
        <input
          type="text"
          placeholder="Hackathon React Typescript"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTodo}>ADD ITEM</button>
      </div>
    </div>
  );
};

export default TodoList;