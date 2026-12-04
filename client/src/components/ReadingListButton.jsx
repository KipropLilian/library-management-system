import { useReadingList } from '../context/ReadingListContext.jsx';

export default function ReadingListButton({ book }) {
  const { isInList, addBook, removeBook } = useReadingList();
  const inList = isInList(book.id);

  return (
    <button
      type="button"
      className={inList ? 'list-button' : 'list-button primary'}
      onClick={() => (inList ? removeBook(book.id) : addBook(book))}
    >
      {inList ? 'Remove from reading list' : 'Add to reading list'}
    </button>
  );
}
