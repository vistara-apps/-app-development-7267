import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { UserProvider } from './context/UserContext'
import AppShell from './components/AppShell'
import Discover from './pages/Discover'
import Search from './pages/Search'
import Watchlist from './pages/Watchlist'
import Social from './pages/Social'
import Profile from './pages/Profile'

function App() {
  return (
    <UserProvider>
      <div className="min-h-screen bg-bg text-text-primary">
        <AppShell>
          <Routes>
            <Route path="/" element={<Discover />} />
            <Route path="/search" element={<Search />} />
            <Route path="/watchlist" element={<Watchlist />} />
            <Route path="/social" element={<Social />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </AppShell>
      </div>
    </UserProvider>
  )
}

export default App