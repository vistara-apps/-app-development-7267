import React, { useState, useRef, useEffect } from 'react'
import { Search, X } from 'lucide-react'

const SearchInput = ({ 
  placeholder = "Search movies and TV shows...", 
  onSearch, 
  value = "",
  onChange,
  variant = 'default' 
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSearch && value.trim()) {
      onSearch(value.trim())
    }
  }

  const handleClear = () => {
    if (onChange) {
      onChange('')
    }
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      inputRef.current?.blur()
    }
  }

  const baseClasses = "w-full bg-surface text-text-primary placeholder-text-secondary border border-transparent rounded-lg transition-all duration-base ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
  const sizeClasses = variant === 'large' ? 'px-4 py-3 text-base' : 'px-4 py-2 text-sm'
  const iconSize = variant === 'large' ? 20 : 16

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search 
            size={iconSize} 
            className={`transition-colors duration-base ${
              isFocused ? 'text-accent' : 'text-text-secondary'
            }`}
          />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`${baseClasses} ${sizeClasses} pl-10 ${
            value ? 'pr-10' : 'pr-4'
          }`}
        />
        
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-secondary hover:text-accent transition-colors duration-base"
          >
            <X size={iconSize} />
          </button>
        )}
      </div>
      
      {variant === 'withIcon' && (
        <button
          type="submit"
          disabled={!value.trim()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-accent text-bg px-3 py-1 rounded-md text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-base ease-smooth hover:bg-accent/90"
        >
          Search
        </button>
      )}
    </form>
  )
}

export default SearchInput