import { Link } from 'react-router-dom'
import { useState } from 'react'
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaGamepad } from 'react-icons/fa'
import { useAuthStore } from '../store/authStore'
import { useCartStore } from '../store/cartStore'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuthStore()
  const { items } = useCartStore()

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">DK</span>
            </div>
            <span className="text-2xl font-display font-bold text-primary-600">DigiKart</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/browse" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Browse
            </Link>
            <Link to="/gaming" className="flex items-center space-x-1 text-gray-700 hover:text-gaming-purple font-medium transition-colors">
              <FaGamepad />
              <span>Gaming</span>
            </Link>
            <Link to="/seller" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Sell
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Cart */}
            <Link to="/checkout" className="relative p-2 text-gray-700 hover:text-primary-600 transition-colors">
              <FaShoppingCart size={20} />
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="flex items-center space-x-3">
                <Link to="/profile" className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors">
                  <FaUser />
                  <span className="font-medium">{user.name}</span>
                </Link>
                <button onClick={logout} className="text-sm text-gray-600 hover:text-gray-900">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/auth" className="btn-primary">
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-primary-600"
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link to="/browse" className="text-gray-700 hover:text-primary-600 font-medium">
                Browse
              </Link>
              <Link to="/gaming" className="flex items-center space-x-2 text-gray-700 hover:text-gaming-purple font-medium">
                <FaGamepad />
                <span>Gaming</span>
              </Link>
              <Link to="/seller" className="text-gray-700 hover:text-primary-600 font-medium">
                Sell
              </Link>
              {user ? (
                <>
                  <Link to="/profile" className="text-gray-700 hover:text-primary-600 font-medium">
                    Profile
                  </Link>
                  <button onClick={logout} className="text-left text-gray-700 hover:text-primary-600 font-medium">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/auth" className="btn-primary inline-block text-center">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
