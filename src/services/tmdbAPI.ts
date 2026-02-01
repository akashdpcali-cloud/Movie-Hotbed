import axios from 'axios';

const API_KEY = '41ee980e4b5f05f6693fda00eb7c4fd4';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_URL = 'https://image.tmdb.org/t/p/w1280';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export interface Movie {
  id: number;
  title?: string;
  name?: string;
  poster_path: string;
  backdrop_path: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  release_date?: string;
  first_air_date?: string;
  popularity: number;
  genre_ids: number[];
  media_type?: 'movie' | 'tv';
}

export interface MovieDetails extends Movie {
  runtime?: number;
  number_of_seasons?: number;
  number_of_episodes?: number;
  genres: { id: number; name: string }[];
  cast: Cast[];
  crew: Crew[];
  videos: { results: Video[] };
  recommendations: { results: Movie[] };
  budget?: number;
}

export interface TVSeries extends Movie {
  name: string;
  first_air_date: string;
  number_of_seasons: number;
  number_of_episodes: number;
}

export interface TVSeriesDetails extends TVSeries {
  genres: { id: number; name: string }[];
  cast: Cast[];
  crew: Crew[];
  videos: { results: Video[] };
  recommendations: { results: TVSeries[] };
}

export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string;
  order: number;
}

export interface Crew {
  id: number;
  name: string;
  job: string;
  profile_path: string;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  type: string;
  site: string;
}

export interface Genre {
  id: number;
  name: string;
}

// Fetch methods
export const tmdbAPI = {
  // Trending Movies
  getTrendingMovies: (page = 1) =>
    api.get<{ results: Movie[] }>('/trending/movie/week', {
      params: { page },
    }),

  // Trending TV Series
  getTrendingTVSeries: (page = 1) =>
    api.get<{ results: TVSeries[] }>('/trending/tv/week', {
      params: { page },
    }),

  // Popular Movies
  getPopularMovies: (page = 1) =>
    api.get<{ results: Movie[] }>('/movie/popular', {
      params: { page },
    }),

  // Popular TV Series
  getPopularTVSeries: (page = 1) =>
    api.get<{ results: TVSeries[] }>('/tv/popular', {
      params: { page },
    }),

  // Top Rated Movies
  getTopRatedMovies: (page = 1) =>
    api.get<{ results: Movie[] }>('/movie/top_rated', {
      params: { page },
    }),

  // Top Rated TV Series
  getTopRatedTVSeries: (page = 1) =>
    api.get<{ results: TVSeries[] }>('/tv/top_rated', {
      params: { page },
    }),

  // Upcoming Movies
  getUpcomingMovies: (page = 1) =>
    api.get<{ results: Movie[] }>('/movie/upcoming', {
      params: { page },
    }),

  // On-The-Air TV Series
  getOnTheAirTVSeries: (page = 1) =>
    api.get<{ results: TVSeries[] }>('/tv/on_the_air', {
      params: { page },
    }),

  // Search Movies
  searchMovies: (query: string, page = 1) =>
    api.get<{ results: Movie[] }>('/search/movie', {
      params: { query, page },
    }),

  // Search TV Series
  searchTVSeries: (query: string, page = 1) =>
    api.get<{ results: TVSeries[] }>('/search/tv', {
      params: { query, page },
    }),

  // Get Movie Details
  getMovieDetails: (movieId: number) =>
    api.get<MovieDetails>(`/movie/${movieId}`, {
      params: {
        append_to_response: 'credits,videos,recommendations',
      },
    }),

  // Get TV Series Details
  getTVSeriesDetails: (seriesId: number) =>
    api.get<TVSeriesDetails>(`/tv/${seriesId}`, {
      params: {
        append_to_response: 'credits,videos,recommendations',
      },
    }),

  // Get Genres for Movies
  getGenres: () =>
    api.get<{ genres: Genre[] }>('/genre/movie/list'),

  // Get Genres for TV
  getTVGenres: () =>
    api.get<{ genres: Genre[] }>('/genre/tv/list'),

  // Filter by Genre (Movies)
  getMoviesByGenre: (genreId: number, page = 1) =>
    api.get<{ results: Movie[] }>('/discover/movie', {
      params: { with_genres: genreId, page },
    }),

  // Filter by Genre (TV)
  getTVByGenre: (genreId: number, page = 1) =>
    api.get<{ results: TVSeries[] }>('/discover/tv', {
      params: { with_genres: genreId, page },
    }),

  // Get Images
  getImageUrl: (path: string, size: 'w500' | 'w1280' = 'w500') =>
    `${size === 'w1280' ? BACKDROP_URL : IMAGE_BASE_URL}${path}`,

  // Get Movie Credits
  getMovieCredits: (movieId: number) =>
    api.get<{ cast: Cast[]; crew: Crew[] }>(`/movie/${movieId}/credits`),

  // Get TV Series Credits
  getTVCredits: (seriesId: number) =>
    api.get<{ cast: Cast[]; crew: Crew[] }>(`/tv/${seriesId}/credits`),

  // Get Movie Reviews
  getMovieReviews: (movieId: number, page = 1) =>
    api.get(`/movie/${movieId}/reviews`, {
      params: { page },
    }),

  // Get TV Reviews
  getTVReviews: (seriesId: number, page = 1) =>
    api.get(`/tv/${seriesId}/reviews`, {
      params: { page },
    }),

  // Get Similar Movies
  getSimilarMovies: (movieId: number, page = 1) =>
    api.get<{ results: Movie[] }>(`/movie/${movieId}/similar`, {
      params: { page },
    }),

  // Get Similar TV Series
  getSimilarTVSeries: (seriesId: number, page = 1) =>
    api.get<{ results: TVSeries[] }>(`/tv/${seriesId}/similar`, {
      params: { page },
    }),
};

export const getImageUrl = (path: string | null, isBanner = false) => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return isBanner
    ? `https://image.tmdb.org/t/p/w1280${path}`
    : `https://image.tmdb.org/t/p/w500${path}`;
};
