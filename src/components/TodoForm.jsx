import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [type, setType] = useState('text');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim(), type);
    setText('');
    setType('text');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Что нужно сделать?"
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="text">Текст</option>
        <option value="call">Звонок</option>
        <option value="meeting">Встреча</option>
      </select>
      <button type="submit">Добавить</button>
    </form>
  );
}

export default TodoForm;