import React, { useState, useEffect, useCallback } from 'react'
import { tmdbApi } from '../services/tmdbApi'
import SearchInput from '../components/SearchInput'
import ContentCard from '../components/ContentCard'
import { Filter, Grid, List } from 'lucide-react'

const Search = () => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [filters, setFilters] = useState({
    type: 'all', // 'all', 'movie', 'tv'
    year: '',
    genre: ''
  })
  const [showFilters, setShowFilters] = useState(false)

  const searchContent = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    try {
      setLoading(true)
      const data = await tmdbApi.search(searchQuery)
      setResults(data.results || [])
    } catch (error) {
      console.error('Search error:', error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchContent(query)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [query, searchContent])

  const filteredResults = results.filter(item => {
    if (filters.type !== 'all') {
      if (filters.type === 'movie' && item.media_type !== 'movie') return false
      if (filters.type === 'tv' && item.media_type !== 'tv') return false
    }
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-6">
          Search Content
        </h1>
        
        <div className="space-y-4">
          <SearchInput
            value={query}
            onChange={setQuery}
            onSearch={searchContent}
            placeholder="Search for movies, TV shows, and more..."
            variant="large"
          />
          
          {/* Search Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 text-text-secondary hover:text-accent transition-colors duration-base"
              >
                <Filter size={16} />
                <span className="text-sm">Filters</span>
              </button>
              
              {query && (
                <span className="text-sm text-text-secondary">
                  {loading ? 'Searching...' : `${filteredResults.length} results`}
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors duration-base ${
                  viewMode === 'grid' 
                    ? 'bg-accent text-bg' 
                    : 'text-text-secondary hover:text-accent hover:bg-surface'
                }`}
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors duration-base ${
                  viewMode === 'list' 
                    ? 'bg-accent text-bg' 
                    : 'text-text-secondary hover:text-accent hover:bg-surface'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-surface rounded-lg p-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Content Type
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full bg-bg text-text-primary border border-transparent rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  >
                    <option value="all">All</option>
                    <option value="movie">Movies</option>
                    <option value="tv">TV Shows</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Year
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 2023"
                    value={filters.year}
                    onChange={(e) => setFilters(prev => ({ ...prev, year: e.target.value }))}
                    className="w-full bg-bg text-text-primary border border-transparent rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Genre
                  </label>
                  <select
                    value={filters.genre}
                    onChange={(e) => setFilters(prev => ({ ...prev, genre: e.target.value }))}
                    className="w-full bg-bg text-text-primary border border-transparent rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  >
                    <option value="">All Genres</option>
                    <option value="action">Action</option>
                    <option value="comedy">Comedy</option>
                    <option value="drama">Drama</option>
                    <option value="horror">Horror</option>
                    <option value="sci-fi">Sci-Fi</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search Results */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[2/3] bg-surface rounded-lg animate-pulse"></div>
              <div className="space-y-2">
                <div className="h-4 bg-surface rounded animate-pulse"></div>
                <div className="h-3 bg-surface rounded w-2/3 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      ) : query && filteredResults.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-text-secondary text-lg mb-2">No results found</div>
          <p className="text-text-secondary">
            Try adjusting your search terms or filters
          </p>
        </div>
      ) : query ? (
        <div className={
          viewMode === 'grid' 
            ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
            : "space-y-4"
        }>
          {filteredResults.map((item) => (
            <ContentCard 
              key={item.id} 
              content={item} 
              variant={viewMode === 'list' ? 'compact' : 'default'}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-text-secondary text-lg mb-2">Start typing to search</div>
          <p className="text-text-secondary">
            Find movies, TV shows, and more from your favorite streaming platforms
          </p>
        </div>
      )}
    </div>
  )
}

export default Search