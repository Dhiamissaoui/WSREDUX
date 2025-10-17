import { Link, useLocation } from "react-router-dom";

const Navlist = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container">
        {/* Brand */}
        <Link to="/" className="navbar-brand text-white fw-bold fs-3">
          <i className="fas fa-tasks me-2"></i>
          TaskMaster
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon">
            <i className="fas fa-bars text-white"></i>
          </span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link text-white fw-semibold px-3 py-2 rounded-pill transition-all ${location.pathname === '/' ? 'active-nav' : ''
                  }`}
              >
                <i className="fas fa-home me-2"></i>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/Listtask"
                className={`nav-link text-white fw-semibold px-3 py-2 rounded-pill transition-all ${location.pathname === '/Listtask' ? 'active-nav' : ''
                  }`}
              >
                <i className="fas fa-list-check me-2"></i>
                Tasks
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navlist;