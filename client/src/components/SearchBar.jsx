import { useEffect, useState } from 'react';

const DEBOUNCE_MS = 300;

// Calls onSearch with the trimmed value once the user stops typing for DEBOUNCE_MS.
export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value.trim());
    }, DEBOUNCE_MS);

    // Cancel the pending call if the user types again before the delay ends.
    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <label className="field field--grow">
      Search by title or author
      <input
        type="search"
        placeholder="e.g. Dune or Herbert"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </label>
  );
}
