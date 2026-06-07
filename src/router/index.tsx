import { createBrowserRouter } from 'react-router-dom'
import { App } from '../App'
import { Home } from '../pages/Home/Home'
import { BlogList } from '../pages/Blog/BlogList'
import { BlogDetail } from '../pages/Blog/BlogDetail'

const NotFound = () => (
  <div style={{ padding: '10rem 0', textAlign: 'center', opacity: 0.4, fontSize: '0.875rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
    Sayfa Bulunamadı
  </div>
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'blog', element: <BlogList /> },
      { path: 'blog/:slug', element: <BlogDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
