import { Link, useLocation } from 'react-router-dom'
import { routes } from '@/routes'

function Header() {
  const location = useLocation()

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">Z</span>
          <span className="header__logo-text">ZZZ 大模型中转站</span>
        </Link>
        <nav className="header__nav">
          {routes.map((route) => (
            <Link
              key={route.path}
              to={route.path}
              className={`header__nav-link ${
                location.pathname === route.path ? 'header__nav-link--active' : ''
              }`}
            >
              {route.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
