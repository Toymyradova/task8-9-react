import { memo } from 'react';

const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content" onClick={() => onToggle(todo.id)}>
        <span className="todo-checkbox">{todo.completed ? '✅' : '⬜'}</span>
        <span className="todo-text">{todo.text}</span>
        <span className="todo-type">{todo.type}</span>
      </div>
      <button className="btn-delete" onClick={() => onDelete(todo.id)}>
        🗑️
      </button>
    </li>
  );
});

export default TodoItem;