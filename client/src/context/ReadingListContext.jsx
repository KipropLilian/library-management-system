import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { useAuth } from './AuthContext.jsx';
import { loadList, saveList, storageKeyFor } from '../lib/readingListStorage.js';

export function readingListReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { storageKey: action.storageKey, items: action.items };
    case 'ADD_BOOK': {
      if (state.items.some((item) => item.id === action.book.id)) return state;
      return { ...state, items: [...state.items, action.book] };
    }
    case 'REMOVE_BOOK':
      return { ...state, items: state.items.filter((item) => item.id !== action.id) };
    case 'CLEAR_LIST':
      return { ...state, items: [] };
    default:
      throw new Error(`Unknown reading list action: ${action.type}`);
  }
}

const ReadingListContext = createContext(null);

export function ReadingListProvider({ children }) {
  const { user } = useAuth();
  const storageKey = storageKeyFor(user);

  // Start with the right list for the current user, so there's no empty flash on load.
  const [state, dispatch] = useReducer(readingListReducer, storageKey, (key) => ({
    storageKey: key,
    items: loadList(key),
  }));

  // When the user changes (login or logout), load that user's list.
  useEffect(() => {
    if (state.storageKey !== storageKey) {
      dispatch({ type: 'HYDRATE', storageKey, items: loadList(storageKey) });
    }
  }, [storageKey, state.storageKey]);

  // Save only under the key the current items were loaded for, so one user's books never land in another's list.
  useEffect(() => {
    saveList(state.storageKey, state.items);
  }, [state.storageKey, state.items]);

  const value = useMemo(
    () => ({
      items: state.items,
      count: state.items.length,
      isInList: (id) => state.items.some((item) => item.id === id),
      addBook: (book) =>
        dispatch({
          type: 'ADD_BOOK',
          book: { id: book.id, title: book.title, author: book.author },
        }),
      removeBook: (id) => dispatch({ type: 'REMOVE_BOOK', id }),
      clearList: () => dispatch({ type: 'CLEAR_LIST' }),
    }),
    [state.items],
  );

  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>;
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) throw new Error('useReadingList must be used inside <ReadingListProvider>');
  return context;
}
