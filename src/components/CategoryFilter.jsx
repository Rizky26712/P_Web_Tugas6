function CategoryFilter({
  categories,
  onCategoryChange,
}) {
  return (
    <select
      onChange={(e) =>
        onCategoryChange(e.target.value)
      }
    >
      <option value="all">
        Semua Kategori
      </option>

      {categories.map((category) => (
        <option
          key={category}
          value={category}
        >
          {category}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;