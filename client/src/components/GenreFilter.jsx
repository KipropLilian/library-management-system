import { useEffect, useState } from 'react';
import { getJson } from '../api.js';

// Dropdown of genres. Value is the selected genre id as a string ('' means all genres).
export default function GenreFilter({ value, onChange }) {
  const [genres, setGenres] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    getJson('/genres', { signal: controller.signal })
      .then(setGenres)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      });
    return () => controller.abort();
  }, []);

  return (
    <label className="field">
      Genre
      <select value={value} onChange={(e) => onChange(e.target.value)} disabled={!!error}>
        <option value="">All genres</option>
        {genres.map((genre) => (
          <option key={genre.id} value={String(genre.id)}>
            {genre.name}
          </option>
        ))}
      </select>
      {error && <span className="status error">Genres unavailable</span>}
    </label>
  );
}
