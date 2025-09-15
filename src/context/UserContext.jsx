import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [watchlist, setWatchlist] = useState([])
  const [preferences, setPreferences] = useState({
    favoriteGenres: [],
    streamingServices: []
  })

  useEffect(() => {
    // Load user data from localStorage on app start
    const savedUser = localStorage.getItem('showspot_user')
    const savedWatchlist = localStorage.getItem('showspot_watchlist')
    const savedPreferences = localStorage.getItem('showspot_preferences')

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    if (savedWatchlist) {
      setWatchlist(JSON.parse(savedWatchlist))
    }
    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences))
    }
  }, [])

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('showspot_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('showspot_user')
  }

  const addToWatchlist = (content) => {
    const newWatchlistItem = {
      id: content.id,
      title: content.title || content.name,
      poster_path: content.poster_path,
      media_type: content.media_type || 'movie',
      status: 'to_watch',
      addedDate: new Date().toISOString()
    }

    const updatedWatchlist = [...watchlist, newWatchlistItem]
    setWatchlist(updatedWatchlist)
    localStorage.setItem('showspot_watchlist', JSON.stringify(updatedWatchlist))
  }

  const removeFromWatchlist = (contentId) => {
    const updatedWatchlist = watchlist.filter(item => item.id !== contentId)
    setWatchlist(updatedWatchlist)
    localStorage.setItem('showspot_watchlist', JSON.stringify(updatedWatchlist))
  }

  const updateWatchlistStatus = (contentId, status) => {
    const updatedWatchlist = watchlist.map(item =>
      item.id === contentId ? { ...item, status } : item
    )
    setWatchlist(updatedWatchlist)
    localStorage.setItem('showspot_watchlist', JSON.stringify(updatedWatchlist))
  }

  const isInWatchlist = (contentId) => {
    return watchlist.some(item => item.id === contentId)
  }

  const updatePreferences = (newPreferences) => {
    setPreferences(newPreferences)
    localStorage.setItem('showspot_preferences', JSON.stringify(newPreferences))
  }

  const value = {
    user,
    watchlist,
    preferences,
    login,
    logout,
    addToWatchlist,
    removeFromWatchlist,
    updateWatchlistStatus,
    isInWatchlist,
    updatePreferences
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}