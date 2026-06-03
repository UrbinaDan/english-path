import { Outlet, Link, useLocation } from "react-router-dom";
import { Compass } from "lucide-react";
import "./MainLayout.css";

export function MainLayout() {
  const location = useLocation();

  return (
    <div className="layout-container">
      <header className="top-nav">
        <Link to="/" className="logo">
          <Compass size={24} />
          ENPath
        </Link>
        <nav className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Dashboard</Link>
          <Link to="/review" className={`nav-link ${location.pathname === '/review' ? 'active' : ''}`}>Review</Link>
        </nav>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
