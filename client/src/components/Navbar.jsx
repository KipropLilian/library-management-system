import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const { count } = useReadingList();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="site-header">
      <div className="navbar">
        <Link to="/" className="site-title">Library Catalog</Link>
        <nav className="nav-links">
          <NavLink to="/" end>Catalog</NavLink>
          <NavLink to="/reading-list">Reading list ({count})</NavLink>
          <NavLink to="/space-booking">Book a space</NavLink>
          {token ? (
            <>
              <span className="muted">{user?.name}</span>
              <button type="button" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Log in</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
