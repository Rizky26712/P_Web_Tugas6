function Sorting({
  sortOrder,
  setSortOrder,
}) {
  return (
    <select
      value={sortOrder}
      onChange={(e) =>
        setSortOrder(e.target.value)
      }
    >
      <option value="">
        Urutkan Harga
      </option>

      <option value="asc">
        Termurah → Termahal
      </option>

      <option value="desc">
        Termahal → Termurah
      </option>
    </select>
  );
}

export default Sorting;