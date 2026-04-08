// ============================================================
// STEP 2a — A basic page component
// ============================================================
// This is just a normal React component.
// React Router renders it when the URL is exactly "/".
//
// There is nothing router-specific in this file — that is
// intentional. Pages don't need to know they are pages;
// the router configuration in main.tsx handles all of that.
// ============================================================

export default function Home() {
  return (
    <div>
      <h1>Welcome Home</h1>
      <p>
        This is the <strong>index route</strong> — it renders at the root path{" "}
        <code>/</code>.
      </p>
      <p>
        Notice that the nav bar above never disappears as you move between
        pages. That is the layout route at work — the{" "}
        <code>&lt;Layout&gt;</code> component wraps every page and only the
        content inside <code>&lt;Outlet /&gt;</code> changes.
      </p>
      <p>Try clicking the links in the nav to see different pages load.</p>
    </div>
  );
}
