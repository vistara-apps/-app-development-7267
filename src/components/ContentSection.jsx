import React from 'react'
import ContentCard from './ContentCard'
import { ChevronRight } from 'lucide-react'

const ContentSection = ({ 
  title, 
  content = [], 
  loading = false, 
  onSeeMore,
  variant = 'default'
}) => {
  if (loading) {
    return (
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 bg-surface rounded w-48 animate-pulse"></div>
        </div>
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-48 flex-shrink-0">
              <div className="aspect-[2/3] bg-surface rounded-lg animate-pulse"></div>
              <div className="mt-3 space-y-2">
                <div className="h-4 bg-surface rounded animate-pulse"></div>
                <div className="h-3 bg-surface rounded w-2/3 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (!content.length) {
    return null
  }

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-text-primary">
          {title}
        </h2>
        {onSeeMore && (
          <button
            onClick={onSeeMore}
            className="flex items-center space-x-1 text-accent hover:text-accent/80 transition-colors duration-base text-sm font-medium"
          >
            <span>See More</span>
            <ChevronRight size={16} />
          </button>
        )}
      </div>
      
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4">
        {content.map((item) => (
          <ContentCard 
            key={item.id} 
            content={item} 
            variant={variant}
          />
        ))}
      </div>
    </section>
  )
}

export default ContentSection