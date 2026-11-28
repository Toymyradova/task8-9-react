function SortControls({ currentSort, onSortChange }) {
  return (
    <div className="sort-controls">
      <label>Сортировка:</label>
      <select value={currentSort} onChange={(e) => onSortChange(e.target.value)}>
        <option value="date-desc">Сначала новые</option>
        <option value="date-asc">Сначала старые</option>
        <option value="alpha-asc">По алфавиту (А-Я)</option>
        <option value="alpha-desc">По алфавиту (Я-А)</option>
      </select>
    </div>
  );
}

export default SortControls;