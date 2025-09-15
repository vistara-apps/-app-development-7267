const TMDB_BASE_URL = 'https://api.themoviedb.org/3'
const TMDB_API_KEY = '4e44d9029b1270a757cddc766a1bcb63' // Demo key - replace with your own
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'

class TMDBApi {
  async request(endpoint, params = {}) {
    const url = new URL(`${TMDB_BASE_URL}${endpoint}`)
    url.searchParams.append('api_key', TMDB_API_KEY)
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, value)
      }
    })

    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error('TMDB API request failed:', error)
      throw error
    }
  }

  // Get trending movies and TV shows
  async getTrending(mediaType = 'all', timeWindow = 'week') {
    return this.request(`/trending/${mediaType}/${timeWindow}`)
  }

  // Get popular movies
  async getPopularMovies(page = 1) {
    return this.request('/movie/popular', { page })
  }

  // Get popular TV shows
  async getPopularTVShows(page = 1) {
    return this.request('/tv/popular', { page })
  }

  // Get top rated movies
  async getTopRatedMovies(page = 1) {
    return this.request('/movie/top_rated', { page })
  }

  // Get top rated TV shows
  async getTopRatedTVShows(page = 1) {
    return this.request('/tv/top_rated', { page })
  }

  // Search for movies and TV shows
  async search(query, page = 1) {
    return this.request('/search/multi', { query, page })
  }

  // Get movie details
  async getMovieDetails(movieId) {
    return this.request(`/movie/${movieId}`)
  }

  // Get TV show details
  async getTVShowDetails(tvId) {
    return this.request(`/tv/${tvId}`)
  }

  // Get movie recommendations
  async getMovieRecommendations(movieId, page = 1) {
    return this.request(`/movie/${movieId}/recommendations`, { page })
  }

  // Get TV show recommendations
  async getTVShowRecommendations(tvId, page = 1) {
    return this.request(`/tv/${tvId}/recommendations`, { page })
  }

  // Get discover movies with filters
  async discoverMovies(params = {}) {
    return this.request('/discover/movie', params)
  }

  // Get discover TV shows with filters
  async discoverTVShows(params = {}) {
    return this.request('/discover/tv', params)
  }

  // Get movie genres
  async getMovieGenres() {
    return this.request('/genre/movie/list')
  }

  // Get TV genres
  async getTVGenres() {
    return this.request('/genre/tv/list')
  }

  // Utility function to get full image URL
  getImageUrl(path, size = 'w500') {
    if (!path) return null
    return `${TMDB_IMAGE_BASE_URL}/${size}${path}`
  }

  // Get backdrop image URL
  getBackdropUrl(path, size = 'w1280') {
    return this.getImageUrl(path, size)
  }

  // Get poster image URL
  getPosterUrl(path, size = 'w500') {
    return this.getImageUrl(path, size)
  }
}

export const tmdbApi = new TMDBApi()