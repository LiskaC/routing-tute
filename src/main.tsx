// ============================================================
// STEP 1 — The router
// ============================================================
// React Router needs to know about every page in your app.



// We describe them as an array of route objects and hand
// that array to createBrowserRouter().
//
// Each route needs at least two things:
//   path      — the URL pattern to match, e.g. "/about"
//   Component — the component to render when the URL matches
// ============================================================

import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import NotFound from './pages/NotFound'
import './index.css'

const router = createBrowserRouter([
  {
    // ── STEP 3: Layout route ────────────────────────────────
    // This route renders the Layout component (shared nav bar).
    // Any route listed inside "children" will appear *inside*
    // the Layout, replacing the <Outlet /> placeholder.
    // This means the nav bar is only written once.
    path: '/',
    Component: Layout,

    // errorElement is shown whenever any child route throws —
    // including when the user visits a URL that doesn't exist.
    errorElement: <NotFound />,

    children: [
      // ── STEP 2: Basic routes ──────────────────────────────
      // "index: true" means this route matches the parent path
      // exactly — in this case "/". Think of it as the default
      // child when no other child matches.
      { index: true, Component: Home },

      // A normal child route. path is relative to the parent,
      // so this matches "/about".
      { path: 'about', Component: About },

      {
        // ── STEP 4: Nested routes ─────────────────────────
        // We group blog routes under "/blog".
        // This parent has no Component of its own — it just
        // organises its children under a shared path prefix.
        path: 'blog',
        children: [
          // Matches "/blog" exactly (the blog index page).
          { index: true, Component: Blog },

          // ── STEP 5: Dynamic segment ───────────────────────
          // The colon marks a dynamic segment: ":postId".
          // React Router captures whatever is in that part of
          // the URL and makes it available via useParams().
          // e.g. "/blog/1" → postId = "1"
          //      "/blog/42" → postId = "42"
          { path: ':postId', Component: BlogPost },
        ],
      },
    ],
  },
])

// RouterProvider plugs the router into the React tree.
// Everything inside it can now use hooks like useParams,
// useNavigate, and components like <Link> and <NavLink>.
const root = document.getElementById('root')!

ReactDOM.createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
