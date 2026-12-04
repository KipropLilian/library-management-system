import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <span className="badge">{book.genre?.name ?? 'Unknown genre'}</span>
      <h3>{book.title}</h3>
      <div className="meta">{book.author}</div>
      <div className="meta">
        {book.publishedYear} · {book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'}
      </div>
    </Link>
  );
}
