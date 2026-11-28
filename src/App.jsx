import { useState, useEffect, useMemo, useCallback } from 'react';
import TodoForm from './components/TodoForm';
import Filters from './components/Filters';
import Stats from './components/Stats';
import TodoList from './components/TodoList';
import SortControls from './components/SortControls';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('react-todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  useEffect(() => {
    localStorage.setItem('react-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text, type) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      type,
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [...prev, newTodo]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const visibleTodos = useMemo(() => {
    let filtered = todos;
    if (filter === 'active') filtered = filtered.filter((t) => !t.completed);
    if (filter === 'completed') filtered = filtered.filter((t) => t.completed);

    let sorted = [...filtered];
    if (sortBy === 'date-desc') sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (sortBy === 'date-asc') sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    if (sortBy === 'alpha-asc') sorted.sort((a, b) => a.text.localeCompare(b.text));
    if (sortBy === 'alpha-desc') sorted.sort((a, b) => b.text.localeCompare(a.text));

    return sorted;
  }, [todos, filter, sortBy]);

  return (
    <div className="app">
      <h1>📝 Мой Todo-List</h1>
      
      <Stats todos={todos} />

      <TodoForm onAdd={addTodo} />

      <div className="controls">
        <Filters currentFilter={filter} onFilterChange={setFilter} />
        <SortControls currentSort={sortBy} onSortChange={setSortBy} />
      </div>

      <TodoList 
        todos={visibleTodos} 
        onToggle={toggleTodo} 
        onDelete={deleteTodo} 
      />
    </div>
  );
}

export default App;