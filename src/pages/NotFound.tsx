// ============================================================
// BONUS — errorElement (404 page)
// ============================================================
// In main.tsx we set errorElement: <NotFound /> on the root
// route. React Router renders this component whenever:
//   - The user visits a URL that matches no route
//   - Any child route or loader throws an error
//
// It's the router's equivalent of a try/catch for the whole
// page tree.
// ============================================================

import { Link } from "react-router";

export default function NotFound() {
  return (
    <div>
      <h1>404 — Page Not Found</h1>
      <p>The URL you visited doesn't match any route in this app.</p>
      <p>
        Try typing <code>/blog/999</code> in the address bar — that hits the
        BlogPost component, which handles a missing id gracefully. But
        something like <code>/xyz</code> lands here instead, because no route
        matches <code>/xyz</code> at all.
      </p>
      <Link to="/">← Go Home</Link>
    </div>
  );
}
