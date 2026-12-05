import { NavLink, Link, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <Link to="/" className="brand">Campus Twin</Link>
          <nav className="nav" aria-label="Main">
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/twin">Floor plan</NavLink>
            <NavLink to="/buildings">Buildings</NavLink>
            <NavLink to="/forecasts">Forecasts</NavLink>
            <NavLink to="/alerts">Alerts</NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="wrap">
          Campus Twin: student project, Saveetha Engineering College
        </div>
      </footer>
    </>
  );
}

export default Layout;