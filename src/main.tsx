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
    // Layout route: renders the shared nav + <Outlet> for child pages
    path: '/',
    Component: Layout,
    errorElement: <NotFound />,
    children: [
      // Index route: renders at exactly "/"
      { index: true, Component: Home },
      { path: 'about', Component: About },
      {
        // Nested route group for /blog
        path: 'blog',
        children: [
          // Index route: renders at "/blog"
          { index: true, Component: Blog },
          // Dynamic segment: renders at "/blog/:postId"
          { path: ':postId', Component: BlogPost },
        ],
      },
    ],
  },
])

const root = document.getElementById('root')!

ReactDOM.createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
