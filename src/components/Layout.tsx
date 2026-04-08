// ============================================================
// STEP 3 — Layout route
// ============================================================
// A layout route is a component that wraps all child pages.
// It lets you write shared UI (like a nav bar or footer)
// exactly once, instead of repeating it in every page.
//
// The key ingredient is <Outlet />.
// Outlet is a placeholder that says: "render the active
// child route here." When the URL is "/about", React Router
// puts the About component in place of <Outlet />.
// ============================================================

import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <nav className="nav">
        <span className="nav-brand">React Router Demo</span>
        <div className="nav-links">
          {/*
            NavLink works just like <a>, but it knows about
            the router. It automatically adds the CSS class
            "active" to the link whose route is currently
            open — so you can style the active tab differently.

            The "end" prop on the Home link prevents it from
            matching every route that starts with "/" — without
            it, Home would always be highlighted.
          */}
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/blog">Blog</NavLink>
        </div>
      </nav>

      {/*
        <Outlet /> is where the child page renders.
        The nav bar above it stays on screen while only
        the content below changes as the user navigates.
      */}
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
