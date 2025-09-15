import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import ContentCard from '../components/ContentCard'
import { Bookmark, Play, Check, Clock, Filter } from 'lucide-react'

const Watchlist = () => {
  const { watchlist, updateWatchlistStatus } = useUser()
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', name: 'All', icon: Bookmark },
    { id: 'to_watch', name: 'To Watch', icon: Clock },
    { id: 'watching', name: 'Watching', icon: Play },
    { id: 'watched', name: 'Watched', icon: Check },
  ]

  const filteredWatchlist = watchlist.filter(item => {
    if (activeFilter === 'all') return true
    return item.status === activeFilter
  })

  const getStatusCounts = () => {
    return {
      all: watchlist.length,
      to_watch: watchlist.filter(item => item.status === 'to_watch').length,
      watching: watchlist.filter(item => item.status === 'watching').length,
      watched: watchlist.filter(item => item.status === 'watched').length,
    }
  }

  const statusCounts = getStatusCounts()

  const handleStatusChange = (itemId, newStatus) => {
    updateWatchlistStatus(itemId, newStatus)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
          My Watchlist
        </h1>
        <p className="text-lg text-text-secondary">
          Keep track of what you want to watch, what you're watching, and what you've seen
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const Icon = filter.icon
            const count = statusCounts[filter.id]
            const isActive = activeFilter === filter.id
            
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-base ease-smooth ${
                  isActive
                    ? 'bg-accent text-bg'
                    : 'bg-surface text-text-secondary hover:bg-bg hover:text-text-primary'
                }`}
              >
                <Icon size={16} />
                <span>{filter.name}</span>
                {count > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    isActive ? 'bg-bg text-accent' : 'bg-bg text-text-secondary'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Watchlist Content */}
      {watchlist.length === 0 ? (
        <div className="text-center py-16">
          <Bookmark size={64} className="text-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Your watchlist is empty
          </h3>
          <p className="text-text-secondary mb-6">
            Start adding movies and TV shows you want to watch
          </p>
          <a
            href="/"
            className="inline-flex items-center px-6 py-3 bg-accent text-bg font-medium rounded-lg hover:bg-accent/90 transition-colors duration-base"
          >
            Discover Content
          </a>
        </div>
      ) : filteredWatchlist.length === 0 ? (
        <div className="text-center py-16">
          <Filter size={64} className="text-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            No items match this filter
          </h3>
          <p className="text-text-secondary">
            Try selecting a different filter or add more content to your watchlist
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filteredWatchlist.map((item) => (
            <div key={item.id} className="relative group">
              <ContentCard 
                content={item} 
                showWatchlistAction={true}
              />
              
              {/* Status Dropdown */}
              <div className="mt-2">
                <select
                  value={item.status}
                  onChange={(e) => handleStatusChange(item.id, e.target.value)}
                  className="w-full bg-surface text-text-primary border border-transparent rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                >
                  <option value="to_watch">To Watch</option>
                  <option value="watching">Watching</option>
                  <option value="watched">Watched</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Stats */}
      {watchlist.length > 0 && (
        <div className="mt-12 bg-surface rounded-lg p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Watchlist Stats
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {filters.slice(1).map((filter) => {
              const Icon = filter.icon
              const count = statusCounts[filter.id]
              
              return (
                <div key={filter.id} className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mx-auto mb-2">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <div className="text-2xl font-bold text-text-primary">
                    {count}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {filter.name}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default Watchlist