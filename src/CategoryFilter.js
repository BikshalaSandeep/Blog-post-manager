function CategoryFilter({ filter, setFilter }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>Filter by Category: </label>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="General">General</option>
        <option value="Tech">Tech</option>
        <option value="Lifestyle">Lifestyle</option>
        <option value="News">News</option>
      </select>
    </div>
  );
}

export default CategoryFilter;
