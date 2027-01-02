import { Link, useNavigate } from 'react-router';

function AppNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand bg-body-tertiary">
      <div className="container">
        <Link to="/subjects" className="navbar-brand">Awgi</Link>
        <div className="navbar-nav me-auto">
          <Link to="/subjects" className="nav-link">Subjects</Link>
        </div>
        <button className="btn btn-outline-secondary" onClick={() => navigate('/login')}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default AppNavbar;