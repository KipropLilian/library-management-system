import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getJson } from '../api.js';
import ReadingListButton from '../components/ReadingListButton.jsx';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setNotFound(false);

    getJson(`/books/${id}`, { signal: controller.signal })
      .then(setBook)
      .catch((err) => {
        if (err.name === 'AbortError') return;
        if (err.status === 404) setNotFound(true);
        else setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id, retryCount]);

  const backLink = <Link to="/" className="back-link">← Back to the catalog</Link>;

  if (loading) {
    return (
      <>
        {backLink}
        <div className="detail" aria-busy="true">
          <div className="skeleton skeleton-line short" style={{ height: '1.6rem', marginBottom: '1rem' }} />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
        </div>
      </>
    );
  }

  if (notFound) {
    return (
      <>
        {backLink}
        <p className="status">We couldn't find that book. It may have been removed.</p>
      </>
    );
  }

  if (error) {
    return (
      <>
        {backLink}
        <div className="status error" role="alert">
          <p>Couldn't load this book: {error}</p>
          <button type="button" onClick={() => setRetryCount((n) => n + 1)}>
            Try again
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      {backLink}
      <article className="detail">
        <h1>{book.title}</h1>
        <p className="meta">by {book.author}</p>
        <dl>
          <dt>Genre</dt>
          <dd>{book.genre?.name ?? 'Unknown'}</dd>
          <dt>Published</dt>
          <dd>{book.publishedYear}</dd>
          <dt>ISBN</dt>
          <dd>{book.isbn}</dd>
          <dt>Copies</dt>
          <dd>{book.totalCopies}</dd>
          <dt>Added to catalog</dt>
          <dd>{new Date(book.createdAt).toLocaleDateString()}</dd>
        </dl>
        <div className="detail-actions">
          <ReadingListButton book={book} />
        </div>
      </article>
    </>
  );
}
