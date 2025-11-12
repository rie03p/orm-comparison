import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:3001';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');

  const fetchTodos = async () => {
    const { data } = await axios.get(`${API_BASE}/todos`);
    setTodos(data);
  };

  const addTodo = async () => {
    if (!title.trim()) return;
    await axios.post(`${API_BASE}/todos`, { title });
    setTitle('');
    fetchTodos();
  };

  const toggleTodo = async (id: number) => {
    await axios.patch(`${API_BASE}/todos/${id}`);
    fetchTodos();
  };

  const deleteTodo = async (id: number) => {
    await axios.delete(`${API_BASE}/todos/${id}`);
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1 className="title">
          📝 ORM Comparison
          <span className="subtitle">Todo Application</span>
        </h1>

        <div className="add-todo-form">
          <input
            className="todo-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder="What needs to be done?"
          />
          <button className="add-button" onClick={addTodo}>
            Add Todo
          </button>
        </div>

        <div className="todos-container">
          {todos.length === 0 ? (
            <p className="empty-state">No todos yet. Add one above! 🎉</p>
          ) : (
            <ul className="todo-list">
              {todos.map((todo) => (
                <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  <label className="todo-label">
                    <input
                      type="checkbox"
                      className="todo-checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span className="todo-text">{todo.title}</span>
                  </label>
                  <button
                    className="delete-button"
                    onClick={() => deleteTodo(todo.id)}
                    aria-label="Delete todo"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}

          {todos.length > 0 && (
            <div className="todo-stats">
              <span>{todos.filter((t) => !t.completed).length} items left</span>
              <span>{todos.filter((t) => t.completed).length} completed</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
