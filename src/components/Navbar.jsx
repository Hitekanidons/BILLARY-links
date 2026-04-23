import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

const Navbar = () => {
  const { currentUser, logout } = useAuth()

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          BILL^RY x K3NTR3LL3
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Products
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Cart
          </NavLink>
          <NavLink to="/checkout" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Checkout
          </NavLink>
          {currentUser ? (
            <>
              <span className="nav-user">{currentUser.email}</span>
              <button className="nav-logout" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
