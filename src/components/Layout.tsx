import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <nav className="nav">
        <span className="nav-brand">My App</span>
        <div className="nav-links">
          {/* NavLink adds an "active" class automatically when the route matches */}
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/blog">Blog</NavLink>
        </div>
      </nav>

      {/* Outlet renders whichever child route is currently active */}
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
