import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Movie, Genre, tmdbAPI } from '../services/tmdbAPI';
import { MovieGrid } from '../components/MovieCard';
import { FilterSidebar } from '../components/FilterSidebar';
import { Hero } from '../components/Hero';

interface SearchPageProps {
  contentType: 'movies' | 'tv';
}

export const SearchPage: React.FC<SearchPageProps> = ({ contentType }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const query = searchParams.get('q') || '';
  const selectedGenre = searchParams.get('genre')
    ? parseInt(searchParams.get('genre')!)
    : undefined;

  const fetchGenres = useCallback(async () => {
    try {
      let response;
      if (contentType === 'tv') {
        response = await tmdbAPI.getTVGenres();
      } else {
        response = await tmdbAPI.getGenres();
      }
      setGenres(response.data.genres);
    } catch (error) {
      console.error('Error fetching genres:', error);
    }
  }, [contentType]);

  const fetchItems = useCallback(
    async (pageNum: number, searchQuery: string) => {
      try {
        setLoading(pageNum === 1);
        
        let response;
        
        if (contentType === 'tv') {
          if (searchQuery.trim()) {
            response = await tmdbAPI.searchTVSeries(searchQuery, pageNum);
          } else if (selectedGenre) {
            response = await tmdbAPI.getTVByGenre(selectedGenre, pageNum);
          } else {
            response = await tmdbAPI.getPopularTVSeries(pageNum);
          }
        } else {
          if (searchQuery.trim()) {
            response = await tmdbAPI.searchMovies(searchQuery, pageNum);
          } else if (selectedGenre) {
            response = await tmdbAPI.getMoviesByGenre(selectedGenre, pageNum);
          } else {
            response = await tmdbAPI.getPopularMovies(pageNum);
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
    },
    [contentType, selectedGenre]
  );

  useEffect(() => {
    fetchGenres();
  }, [contentType, fetchGenres]);

  useEffect(() => {
    setPage(1);
    fetchItems(1, query);
  }, [query, selectedGenre, contentType, fetchItems]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchItems(nextPage, query);
  };

  const handleGenreChange = (genreId: number) => {
    if (selectedGenre === genreId) {
      setSearchParams({});
    } else {
      setSearchParams({ genre: genreId.toString() });
    }
  };

  const handleClearFilters = () => {
    setSearchParams({});
    setItems([]);
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      <Hero
        title={query || `Browse ${contentType === 'tv' ? 'Series' : 'Movies'}`}
        subtitle={
          query
            ? `Search results for "${query}"`
            : `Find your favorite ${contentType === 'tv' ? 'TV series' : 'movies'} by genre and filters`
        }
      />

      <div className="max-w-7xl mx-auto px-2 py-3">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FilterSidebar
              genres={genres}
              onGenreChange={handleGenreChange}
              onRatingChange={() => {}}
              onYearChange={() => {}}
              selectedGenre={selectedGenre}
            />
            {(query || selectedGenre) && (
              <button
                onClick={handleClearFilters}
                className="w-full mt-6 px-4 py-2 bg-dark-card hover:bg-dark-hover border border-purple-500/30 text-purple-400 rounded-lg transition font-medium"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {items.length === 0 && !loading ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg mb-4">
                  {query ? `No results found for "${query}"` : `Start searching for ${contentType === 'tv' ? 'TV series' : 'movies'}`}
                </p>
              </div>
            ) : (
              <>
                <p className="text-gray-400 mb-6">
                  Found {items.length}+ results
                </p>
                <MovieGrid movies={items} loading={loading} contentType={contentType} />

                {hasMore && items.length > 0 && (
                  <div className="flex justify-center mt-12">
                    <button
                      onClick={handleLoadMore}
                      disabled={loading}
                      className="btn-primary disabled:opacity-50"
                    >
                      {loading ? 'Loading...' : 'Load More'}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
