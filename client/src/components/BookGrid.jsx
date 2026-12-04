import { useEffect, useState } from 'react';
import { getJson } from '../api.js';
import BookCard from './BookCard.jsx';
import BookSkeleton from './BookSkeleton.jsx';

const PAGE_SIZE = 12;

// Fetches one page of books for the given filters and renders loading, error, empty, and results states.
export default function BookGrid({ genreId, search, sort }) {
  const [page, setPage] = useState(1);
  const [books, setBooks] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Go back to page 1 whenever the filters change.
  useEffect(() => {
    setPage(1);
  }, [genreId, search, sort]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (genreId) params.set('genreId', genreId);
    if (search) params.set('search', search);
    if (sort) params.set('sort', sort);

    setLoading(true);
    setError(null);

    getJson(`/books?${params.toString()}`, { signal: controller.signal })
      .then((data) => {
        setBooks(data.data);
        setMeta(data.meta);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [genreId, search, sort, page, retryCount]);

  if (loading) {
    return (
      <div className="book-grid" aria-busy="true" aria-label="Loading books">
        {Array.from({ length: 8 }, (_, i) => (
          <BookSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="status error" role="alert">
        <p>Couldn't load books: {error}</p>
        <button type="button" onClick={() => setRetryCount((n) => n + 1)}>
          Try again
        </button>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <p className="status empty-state">
        No books match your search or filter. Try a different term or genre.
      </p>
    );
  }

  return (
    <>
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {meta && meta.totalPages > 1 && (
        <nav className="pagination" aria-label="Pagination">
          <button type="button" onClick={() => setPage((p) => p - 1)} disabled={page <= 1}>
            Previous
          </button>
          <span>
            Page {meta.page} of {meta.totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= meta.totalPages}
          >
            Next
          </button>
        </nav>
      )}
    </>
  );
}
