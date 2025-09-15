import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Search, Bookmark, Users, User, Menu, X } from 'lucide-react'
import { useUser } from '../context/UserContext'

const AppShell = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { user, login, logout } = useUser()

  const navigation = [
    { name: 'Discover', href: '/', icon: Home },
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Watchlist', href: '/watchlist', icon: Bookmark },
    { name: 'Social', href: '/social', icon: Users },
    { name: 'Profile', href: '/profile', icon: User },
  ]

  const handleAuth = () => {
    if (user) {
      logout()
    } else {
      // Simple mock login - in real app this would be a proper auth flow
      login({
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
      })
    }
  }

  return (
    <div className="flex h-screen bg-bg">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow pt-5 bg-surface overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-4">
            <h1 className="text-2xl font-bold text-accent">ShowSpot</h1>
          </div>
          <div className="mt-8 flex-grow flex flex-col">
            <nav className="flex-1 px-2 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`${
                      isActive
                        ? 'bg-accent text-bg'
                        : 'text-text-secondary hover:bg-bg hover:text-text-primary'
                    } group flex items-center px-2 py-2 text-sm font-medium rounded-lg transition-all duration-base ease-smooth`}
                  >
                    <item.icon
                      className={`${
                        isActive ? 'text-bg' : 'text-text-secondary group-hover:text-text-primary'
                      } mr-3 flex-shrink-0 h-5 w-5 transition-colors duration-base ease-smooth`}
                    />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>
          <div className="flex-shrink-0 flex bg-surface p-4">
            <div className="flex items-center w-full">
              {user ? (
                <div className="flex items-center space-x-3">
                  <img
                    className="h-8 w-8 rounded-full"
                    src={user.avatar}
                    alt={user.name}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {user.name}
                    </p>
                  </div>
                  <button
                    onClick={handleAuth}
                    className="text-xs text-text-secondary hover:text-accent transition-colors duration-base"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAuth}
                  className="w-full bg-primary hover:bg-accent text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-base"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden">
        <div className="bg-surface px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-accent">ShowSpot</h1>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-text-primary hover:text-accent transition-colors duration-base"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-surface">
            <div className="flex flex-col h-full">
              <div className="px-4 py-3 flex items-center justify-between border-b border-bg">
                <h1 className="text-xl font-bold text-accent">ShowSpot</h1>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-text-primary hover:text-accent transition-colors duration-base"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="flex-1 px-4 py-4 space-y-2">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`${
                        isActive
                          ? 'bg-accent text-bg'
                          : 'text-text-secondary hover:bg-bg hover:text-text-primary'
                      } group flex items-center px-3 py-3 text-base font-medium rounded-lg transition-all duration-base ease-smooth`}
                    >
                      <item.icon className="mr-4 flex-shrink-0 h-6 w-6" />
                      {item.name}
                    </Link>
                  )
                })}
              </nav>
              <div className="p-4 border-t border-bg">
                {user ? (
                  <div className="flex items-center space-x-3">
                    <img
                      className="h-10 w-10 rounded-full"
                      src={user.avatar}
                      alt={user.name}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">
                        {user.name}
                      </p>
                      <button
                        onClick={handleAuth}
                        className="text-xs text-text-secondary hover:text-accent transition-colors duration-base"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleAuth}
                    className="w-full bg-primary hover:bg-accent text-white text-sm font-medium py-3 px-4 rounded-lg transition-colors duration-base"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell