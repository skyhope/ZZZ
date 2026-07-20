import Home from '@/pages/Home'
import About from '@/pages/About'
import Models from '@/pages/Models'

export const routes = [
  {
    path: '/',
    name: '首页',
    element: <Home />,
  },
  {
    path: '/models',
    name: '模型广场',
    element: <Models />,
  },
  {
    path: '/about',
    name: '关于我们',
    element: <About />,
  },
]
