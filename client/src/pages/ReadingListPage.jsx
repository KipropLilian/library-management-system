import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function ReadingListPage() {
  const { items, count, removeBook, clearList } = useReadingList();

  function handleClear() {
    if (window.confirm('Remove every book from your reading list?')) clearList();
  }

  return (
    <>
      <h1>Reading list</h1>

      {count === 0 ? (
        <p className="status">
          Your reading list is empty. <Link to="/">Browse the catalog</Link> to add books.
        </p>
      ) : (
        <>
          <ul className="list">
            {items.map((item) => (
              <li key={item.id} className="list-item">
                <div>
                  <Link to={`/books/${item.id}`}>{item.title}</Link>
                  <div className="muted">{item.author}</div>
                </div>
                <button type="button" onClick={() => removeBook(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={handleClear}>Clear list</button>
        </>
      )}
    </>
  );
}
