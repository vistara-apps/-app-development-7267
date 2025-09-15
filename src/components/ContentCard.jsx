import React from 'react'
import { Star, Plus, Check, Calendar } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { tmdbApi } from '../services/tmdbApi'

const ContentCard = ({ content, variant = 'default', showWatchlistAction = true }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useUser()
  const inWatchlist = isInWatchlist(content.id)

  const title = content.title || content.name
  const releaseDate = content.release_date || content.first_air_date
  const year = releaseDate ? new Date(releaseDate).getFullYear() : ''
  const rating = content.vote_average
  const posterUrl = tmdbApi.getPosterUrl(content.poster_path)

  const handleWatchlistToggle = (e) => {
    e.stopPropagation()
    if (inWatchlist) {
      removeFromWatchlist(content.id)
    } else {
      addToWatchlist(content)
    }
  }

  const compactClass = variant === 'compact' ? 'w-24 sm:w-32' : 'w-48 sm:w-56'

  return (
    <div className={`${compactClass} flex-shrink-0 group cursor-pointer`}>
      <div className="relative">
        <div className="aspect-[2/3] bg-surface rounded-lg overflow-hidden shadow-card group-hover:shadow-modal transition-all duration-base ease-smooth">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-slow ease-smooth"
            />
          ) : (
            <div className="w-full h-full bg-surface flex items-center justify-center">
              <span className="text-text-secondary text-sm">No Image</span>
            </div>
          )}
        </div>

        {/* Watchlist Button */}
        {showWatchlistAction && (
          <button
            onClick={handleWatchlistToggle}
            className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-sm transition-all duration-base ease-smooth ${
              inWatchlist
                ? 'bg-accent text-bg'
                : 'bg-black/50 text-white hover:bg-accent hover:text-bg'
            }`}
          >
            {inWatchlist ? (
              <Check size={variant === 'compact' ? 14 : 16} />
            ) : (
              <Plus size={variant === 'compact' ? 14 : 16} />
            )}
          </button>
        )}

        {/* Rating Badge */}
        {rating > 0 && (
          <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
            <Star size={12} className="text-yellow-400 fill-current" />
            <span className="text-white text-xs font-medium">
              {rating.toFixed(1)}
            </span>
          </div>
        )}
      </div>

      {/* Content Info */}
      <div className="mt-3 space-y-1">
        <h3 className={`font-semibold text-text-primary line-clamp-2 ${
          variant === 'compact' ? 'text-xs' : 'text-sm'
        }`}>
          {title}
        </h3>
        {year && (
          <div className="flex items-center space-x-1 text-text-secondary">
            <Calendar size={variant === 'compact' ? 10 : 12} />
            <span className={variant === 'compact' ? 'text-xs' : 'text-xs'}>
              {year}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContentCard