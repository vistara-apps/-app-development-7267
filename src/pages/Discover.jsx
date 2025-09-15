import React, { useState, useEffect } from 'react'
import { tmdbApi } from '../services/tmdbApi'
import ContentSection from '../components/ContentSection'
import { Sparkles } from 'lucide-react'

const Discover = () => {
  const [trending, setTrending] = useState([])
  const [popularMovies, setPopularMovies] = useState([])
  const [popularTVShows, setPopularTVShows] = useState([])
  const [topRatedMovies, setTopRatedMovies] = useState([])
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        const [
          trendingData,
          popularMoviesData,
          popularTVData,
          topRatedData
        ] = await Promise.all([
          tmdbApi.getTrending(),
          tmdbApi.getPopularMovies(),
          tmdbApi.getPopularTVShows(),
          tmdbApi.getTopRatedMovies()
        ])

        setTrending(trendingData.results?.slice(0, 10) || [])
        setPopularMovies(popularMoviesData.results?.slice(0, 10) || [])
        setPopularTVShows(popularTVData.results?.slice(0, 10) || [])
        setTopRatedMovies(topRatedData.results?.slice(0, 10) || [])
        
        // Generate basic recommendations (mix of different categories)
        const mixedRecommendations = [
          ...(trendingData.results?.slice(0, 3) || []),
          ...(popularMoviesData.results?.slice(0, 3) || []),
          ...(popularTVData.results?.slice(0, 4) || [])
        ]
        setRecommendations(mixedRecommendations)
        
      } catch (error) {
        console.error('Error fetching content:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Discover Your Next
            <span className="text-accent"> Favorite</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Explore trending movies and TV shows from across all your streaming platforms in one place.
          </p>
        </div>
      </div>

      {/* Personalized Recommendations */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="text-accent" size={24} />
          <h2 className="text-xl sm:text-2xl font-semibold text-text-primary">
            Recommended for You
          </h2>
        </div>
        <p className="text-text-secondary mb-6">
          Curated picks based on trending content and popular choices
        </p>
        
        {loading ? (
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
        ) : (
          <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4">
            {recommendations.map((item) => (
              <ContentCard key={item.id} content={item} />
            ))}
          </div>
        )}
      </div>

      {/* Content Sections */}
      <ContentSection
        title="Trending This Week"
        content={trending}
        loading={loading}
      />

      <ContentSection
        title="Popular Movies"
        content={popularMovies}
        loading={loading}
      />

      <ContentSection
        title="Popular TV Shows"
        content={popularTVShows}
        loading={loading}
      />

      <ContentSection
        title="Top Rated Movies"
        content={topRatedMovies}
        loading={loading}
      />
    </div>
  )
}

export default Discover