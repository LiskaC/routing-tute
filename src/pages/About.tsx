// ============================================================
// STEP 2b — A second basic page
// ============================================================
// This renders at "/about" — a simple child route defined
// alongside Home in the router config in main.tsx.
//
// Notice the nav link for "About" is highlighted when you
// are on this page. That is NavLink's "active" class in action.
// ============================================================

export default function About() {
  return (
    <div>
      <h1>About</h1>
      <p>This app demonstrates the core concepts of React Router, step by step.</p>

      <h2>Concepts covered in this project</h2>
      <ol>
        <li>
          <strong>Basic routes</strong> — map a URL path to a component
          (see <code>Home</code> and <code>About</code> in <code>main.tsx</code>)
        </li>
        <li>
          <strong>Index routes</strong> — the default child when no other
          child matches (<code>index: true</code>)
        </li>
        <li>
          <strong>Layout routes</strong> — shared UI that wraps all child
          pages via <code>&lt;Outlet /&gt;</code> (see <code>Layout.tsx</code>)
        </li>
        <li>
          <strong>NavLink</strong> — like <code>&lt;Link&gt;</code> but adds
          an <code>active</code> CSS class to the current route's link
        </li>
        <li>
          <strong>Nested routes</strong> — grouping related routes under a
          shared path prefix (see the <code>blog</code> children)
        </li>
        <li>
          <strong>Dynamic segments</strong> — capturing part of the URL as a
          variable with <code>:paramName</code> and reading it with{" "}
          <code>useParams()</code> (see <code>BlogPost.tsx</code>)
        </li>
      </ol>
    </div>
  );
}
