import React from 'react';
import { Star, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Movie, getImageUrl } from '../services/tmdbAPI';

interface MovieCardProps {
  movie: Movie;
  contentType?: 'movies' | 'tv';
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, contentType = 'movies' }) => {
  const rating = Math.round(movie.vote_average * 10) / 10;
  const title = movie.title || movie.name || 'Untitled';
  const date = movie.release_date || movie.first_air_date;
  const year = date ? new Date(date).getFullYear() : 'N/A';
  const href = contentType === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`;

  return (
    <Link to={href}>
      <div className="card-hover bg-dark-card rounded-lg overflow-hidden flex flex-col h-full">
        {/* Poster Image */}
        <div className="relative h-[28rem] overflow-hidden bg-dark-hover flex-shrink-0 flex items-center justify-center">
          <img
            src={getImageUrl(movie.poster_path)}
            alt={title}
            className="w-full h-full object-contain"
            loading="lazy"
          />
          {/* Rating Badge */}
          <div className="absolute top-3 right-3 bg-gradient-primary px-3 py-1 rounded-full flex items-center gap-1">
            <Star size={14} className="text-white fill-white" />
            <span className="text-sm font-bold text-white">{rating}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-bold text-white line-clamp-2 mb-2">
            {title}
          </h3>

          {/* Release Date */}
          {date && (
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
              <Calendar size={14} />
              <span>{year}</span>
            </div>
          )}

          {/* Overview */}
          <p className="text-gray-400 text-sm line-clamp-3 flex-grow">
            {movie.overview}
          </p>
        </div>
      </div>
    </Link>
  );
};

interface MovieGridProps {
  movies: Movie[];
  loading?: boolean;
  contentType?: 'movies' | 'tv';
}

export const MovieGrid: React.FC<MovieGridProps> = ({ movies, loading, contentType = 'movies' }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-max">
      {loading
        ? Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="skeleton bg-dark-card rounded-lg h-auto"
            />
          ))
        : movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} contentType={contentType} />
          ))}
    </div>
  );
};
