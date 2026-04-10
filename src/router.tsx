import { createBrowserRouter } from 'react-router'
import About from './pages/About'
import Home from './pages/Home'
import { TOD } from './pages/TOD'

export const router = createBrowserRouter([
  { path: '/', Component: Home, ErrorBoundary: () => <div>Not Found</div> },
  { path: 'tod', Component: TOD },
  {
    path: 'menu',
    children: [
      { index: true, Component: () => <div>Menu</div> },
      { path: 'starter', Component: () => <div>Starter</div> },
    ],
  },
  { path: 'about', Component: About },
])
