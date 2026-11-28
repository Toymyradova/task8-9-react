function Stats({ todos }) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;

  return (
    <div className="stats">
      <span>Всего: <strong>{total}</strong></span>
      <span>Активных: <strong>{active}</strong></span>
      <span>Выполнено: <strong>{completed}</strong></span>
    </div>
  );
}

export default Stats;