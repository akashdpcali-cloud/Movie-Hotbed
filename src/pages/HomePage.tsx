import React, { useEffect, useState, useCallback } from 'react';
import { Movie, tmdbAPI } from '../services/tmdbAPI';
import { MovieGrid } from '../components/MovieCard';
import { Hero } from '../components/Hero';

export const HomePage: React.FC<{ contentType: 'movies' | 'tv'; category: 'trending' | 'popular' | 'toprated' | 'upcoming' }> = ({ contentType, category }) => {
  const [items, setItems] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchItems = useCallback(async (pageNum: number) => {
    try {
      setLoading(pageNum === 1);
      let response;
      
      if (contentType === 'tv') {
        if (category === 'trending') {
          response = await tmdbAPI.getTrendingTVSeries(pageNum);
        } else if (category === 'popular') {
          response = await tmdbAPI.getPopularTVSeries(pageNum);
        } else if (category === 'toprated') {
          response = await tmdbAPI.getTopRatedTVSeries(pageNum);
        } else {
          response = await tmdbAPI.getOnTheAirTVSeries(pageNum);
        }
      } else {
        if (category === 'trending') {
          response = await tmdbAPI.getTrendingMovies(pageNum);
        } else if (category === 'popular') {
          response = await tmdbAPI.getPopularMovies(pageNum);
        } else if (category === 'toprated') {
          response = await tmdbAPI.getTopRatedMovies(pageNum);
        } else {
          response = await tmdbAPI.getUpcomingMovies(pageNum);
        }
      }
      
      if (pageNum === 1) {
        setItems(response.data.results);
      } else {
        setItems((prev) => [...prev, ...response.data.results]);
      }
      
      setHasMore(response.data.results.length === 20);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  }, [contentType, category]);

  useEffect(() => {
    setPage(1);
    setItems([]);
    fetchItems(1);
  }, [contentType, category, fetchItems]);

  return (
    <div className="min-h-screen bg-dark-bg">
      <Hero
        title={contentType === 'tv' ? 'Discover TV Series' : 'Discover Movies'}
        subtitle={contentType === 'tv' 
          ? 'Explore trending TV shows from around the world'
          : 'Explore trending, popular, and top-rated films from around the world'}
        backgroundImage="https://image.tmdb.org/t/p/w1280/jBJWaqoSEXiIuIImd5VirgoDB9d.jpg"
      />

      <div className="max-w-7xl mx-auto px-2 py-3">
        <h2 className="text-3xl font-bold mb-5 gradient-text">
          {category === 'trending' && 'Trending This Week'}
          {category === 'popular' && 'Most Popular'}
          {category === 'toprated' && 'Top Rated'}
          {category === 'upcoming' && 'Coming Soon'}
        </h2>

        <MovieGrid movies={items} loading={loading} contentType={contentType} />

        {/* Pagination Controls */}
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => {
              if (page > 1) {
                const prevPage = page - 1;
                setPage(prevPage);
                fetchItems(prevPage);
              }
            }}
            disabled={page === 1 || loading}
            className="text-2xl text-purple-400 hover:text-purple-300 disabled:text-gray-600 disabled:cursor-not-allowed transition p-2"
            title="Previous page"
          >
            ←
          </button>

          <div className="flex gap-2">
            {[...Array(5)].map((_, index) => {
              const pageNum = page + index - 2;
              return pageNum > 0 ? (
                <button
                  key={pageNum}
                  onClick={() => {
                    setPage(pageNum);
                    fetchItems(pageNum);
                  }}
                  className={`px-3 py-2 rounded transition ${
                    pageNum === page
                      ? 'bg-purple-500 text-white font-semibold'
                      : 'text-gray-300 hover:text-purple-400'
                  }`}
                >
                  {pageNum}
                </button>
              ) : null;
            })}
          </div>

          <button
            onClick={() => {
              if (hasMore) {
                const nextPage = page + 1;
                setPage(nextPage);
                fetchItems(nextPage);
              }
            }}
            disabled={!hasMore || loading}
            className="text-2xl text-purple-400 hover:text-purple-300 disabled:text-gray-600 disabled:cursor-not-allowed transition p-2"
            title="Next page"
          >
            →
          </button>
        </div>

        {!hasMore && (
          <div className="text-center mt-12 text-gray-400">
            <p className="text-lg">You've reached the end</p>
          </div>
        )}
      </div>
    </div>
  );
};
