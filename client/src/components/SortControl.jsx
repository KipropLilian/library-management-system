// Sort order for the book list. Value is 'title', 'author', or '' for the default order.
export default function SortControl({ value, onChange }) {
  return (
    <label className="field">
      Sort by
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Default</option>
        <option value="title">Title (A–Z)</option>
        <option value="author">Author (A–Z)</option>
      </select>
    </label>
  );
}
