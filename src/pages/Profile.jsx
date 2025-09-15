import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import { User, Settings, Eye, Clock, CheckCircle, Star, Edit } from 'lucide-react'

const Profile = () => {
  const { user, watchlist, preferences, updatePreferences } = useUser()
  const [activeTab, setActiveTab] = useState('overview')
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    favoriteGenres: preferences.favoriteGenres || [],
    streamingServices: preferences.streamingServices || []
  })

  const genres = [
    'Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary',
    'Drama', 'Family', 'Fantasy', 'History', 'Horror', 'Music', 'Mystery',
    'Romance', 'Science Fiction', 'Thriller', 'War', 'Western'
  ]

  const streamingServices = [
    'Netflix', 'Amazon Prime Video', 'Disney+', 'HBO Max', 'Hulu',
    'Apple TV+', 'Paramount+', 'Peacock', 'Starz', 'Showtime'
  ]

  const tabs = [
    { id: 'overview', name: 'Overview', icon: User },
    { id: 'settings', name: 'Preferences', icon: Settings }
  ]

  const getWatchlistStats = () => {
    const toWatch = watchlist.filter(item => item.status === 'to_watch').length
    const watching = watchlist.filter(item => item.status === 'watching').length
    const watched = watchlist.filter(item => item.status === 'watched').length
    
    return { toWatch, watching, watched, total: watchlist.length }
  }

  const stats = getWatchlistStats()

  const handleGenreToggle = (genre) => {
    setEditForm(prev => ({
      ...prev,
      favoriteGenres: prev.favoriteGenres.includes(genre)
        ? prev.favoriteGenres.filter(g => g !== genre)
        : [...prev.favoriteGenres, genre]
    }))
  }

  const handleServiceToggle = (service) => {
    setEditForm(prev => ({
      ...prev,
      streamingServices: prev.streamingServices.includes(service)
        ? prev.streamingServices.filter(s => s !== service)
        : [...prev.streamingServices, service]
    }))
  }

  const handleSavePreferences = () => {
    updatePreferences(editForm)
    setIsEditing(false)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          Profile
        </h1>
        <p className="text-lg text-text-secondary">
          Manage your preferences and view your viewing statistics
        </p>
      </div>

      {/* Sign In Prompt */}
      {!user && (
        <div className="bg-surface rounded-lg p-8 text-center">
          <User size={64} className="text-accent mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Sign in to view your profile
          </h3>
          <p className="text-text-secondary mb-6">
            Track your watching progress and customize your preferences
          </p>
          <button className="bg-accent text-bg px-6 py-3 rounded-lg font-medium hover:bg-accent/90 transition-colors duration-base">
            Sign In
          </button>
        </div>
      )}

      {/* Profile Content */}
      {user && (
        <>
          {/* User Info */}
          <div className="bg-surface rounded-lg p-6 mb-8">
            <div className="flex items-center space-x-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h2 className="text-xl font-semibold text-text-primary">
                  {user.name}
                </h2>
                <p className="text-text-secondary">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-surface rounded-lg p-1 mb-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-base flex-1 justify-center ${
                    isActive
                      ? 'bg-accent text-bg'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.name}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Watchlist Statistics */}
              <div className="bg-surface rounded-lg p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-6">
                  Watchlist Statistics
                </h3>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mx-auto mb-2">
                      <Eye size={20} className="text-accent" />
                    </div>
                    <div className="text-2xl font-bold text-text-primary">
                      {stats.total}
                    </div>
                    <div className="text-sm text-text-secondary">Total</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-yellow-500/10 rounded-lg mx-auto mb-2">
                      <Clock size={20} className="text-yellow-500" />
                    </div>
                    <div className="text-2xl font-bold text-text-primary">
                      {stats.toWatch}
                    </div>
                    <div className="text-sm text-text-secondary">To Watch</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-lg mx-auto mb-2">
                      <Star size={20} className="text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold text-text-primary">
                      {stats.watching}
                    </div>
                    <div className="text-sm text-text-secondary">Watching</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-green-500/10 rounded-lg mx-auto mb-2">
                      <CheckCircle size={20} className="text-green-500" />
                    </div>
                    <div className="text-2xl font-bold text-text-primary">
                      {stats.watched}
                    </div>
                    <div className="text-sm text-text-secondary">Watched</div>
                  </div>
                </div>
              </div>

              {/* Current Preferences */}
              <div className="bg-surface rounded-lg p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-6">
                  Current Preferences
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">
                      Favorite Genres
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {preferences.favoriteGenres.length > 0 ? (
                        preferences.favoriteGenres.map((genre) => (
                          <span
                            key={genre}
                            className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
                          >
                            {genre}
                          </span>
                        ))
                      ) : (
                        <span className="text-text-secondary text-sm">
                          No genres selected
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-text-primary mb-2">
                      Streaming Services
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {preferences.streamingServices.length > 0 ? (
                        preferences.streamingServices.map((service) => (
                          <span
                            key={service}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                          >
                            {service}
                          </span>
                        ))
                      ) : (
                        <span className="text-text-secondary text-sm">
                          No services selected
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-surface rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-text-primary">
                  Content Preferences
                </h3>
                {!isEditing ? (
                  <button
                    onClick={() => {
                      setIsEditing(true)
                      setEditForm({
                        favoriteGenres: preferences.favoriteGenres || [],
                        streamingServices: preferences.streamingServices || []
                      })
                    }}
                    className="flex items-center space-x-2 text-accent hover:text-accent/80 transition-colors duration-base"
                  >
                    <Edit size={16} />
                    <span>Edit</span>
                  </button>
                ) : (
                  <div className="space-x-2">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors duration-base"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSavePreferences}
                      className="px-4 py-2 bg-accent text-bg rounded-lg hover:bg-accent/90 transition-colors duration-base"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* Favorite Genres */}
                <div>
                  <h4 className="text-sm font-medium text-text-primary mb-3">
                    Favorite Genres
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {genres.map((genre) => {
                      const isSelected = isEditing 
                        ? editForm.favoriteGenres.includes(genre)
                        : preferences.favoriteGenres.includes(genre)
                      
                      return (
                        <button
                          key={genre}
                          onClick={() => isEditing && handleGenreToggle(genre)}
                          disabled={!isEditing}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-base ${
                            isSelected
                              ? 'bg-accent text-bg'
                              : 'bg-bg text-text-secondary hover:bg-surface hover:text-text-primary'
                          } ${!isEditing && 'cursor-default'}`}
                        >
                          {genre}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Streaming Services */}
                <div>
                  <h4 className="text-sm font-medium text-text-primary mb-3">
                    Streaming Services
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {streamingServices.map((service) => {
                      const isSelected = isEditing
                        ? editForm.streamingServices.includes(service)
                        : preferences.streamingServices.includes(service)
                      
                      return (
                        <button
                          key={service}
                          onClick={() => isEditing && handleServiceToggle(service)}
                          disabled={!isEditing}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-base text-left ${
                            isSelected
                              ? 'bg-primary text-white'
                              : 'bg-bg text-text-secondary hover:bg-surface hover:text-text-primary'
                          } ${!isEditing && 'cursor-default'}`}
                        >
                          {service}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Profile