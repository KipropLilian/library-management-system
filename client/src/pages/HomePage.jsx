import { useState } from 'react';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';
import GenreFilter from '../components/GenreFilter.jsx';
import SortControl from '../components/SortControl.jsx';

// Owns the shared filter state; BookGrid reads it and fetches matching books.
export default function HomePage() {
  const [genreId, setGenreId] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');

  return (
    <>
      <h1>Browse books</h1>

      <div className="toolbar">
        <SearchBar onSearch={setSearch} />
        <GenreFilter value={genreId} onChange={setGenreId} />
        <SortControl value={sort} onChange={setSort} />
      </div>

      <BookGrid genreId={genreId} search={search} sort={sort} />
    </>
  );
}
