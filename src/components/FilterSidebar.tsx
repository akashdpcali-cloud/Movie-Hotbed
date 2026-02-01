import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Genre } from '../services/tmdbAPI';

interface FilterSidebarProps {
  genres: Genre[];
  onGenreChange: (genreId: number) => void;
  onRatingChange: (rating: number) => void;
  onYearChange: (year: number) => void;
  selectedGenre?: number;
  selectedRating?: number;
  selectedYear?: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  genres,
  onGenreChange,
  onRatingChange,
  onYearChange,
  selectedGenre,
  selectedRating,
  selectedYear,
}) => {
  const [expandedSections, setExpandedSections] = useState({
    genres: true,
    rating: false,
    year: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold gradient-text mb-6">Filters</h2>

      {/* Genres */}
      <div className="bg-dark-card rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('genres')}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-dark-hover transition"
        >
          <span className="font-semibold text-white">Genres</span>
          <ChevronDown
            size={18}
            className={`transition ${expandedSections.genres ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.genres && (
          <div className="px-4 py-3 border-t border-purple-500/10 max-h-60 overflow-y-auto space-y-2">
            {genres.map((genre) => (
              <label
                key={genre.id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={selectedGenre === genre.id}
                  onChange={() => onGenreChange(genre.id)}
                  className="w-4 h-4 rounded bg-dark-hover border border-purple-500/30 cursor-pointer accent-purple-500"
                />
                <span className="text-gray-300 group-hover:text-purple-400 transition">
                  {genre.name}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="bg-dark-card rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('rating')}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-dark-hover transition"
        >
          <span className="font-semibold text-white">Rating</span>
          <ChevronDown
            size={18}
            className={`transition ${expandedSections.rating ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.rating && (
          <div className="px-4 py-3 border-t border-purple-500/10 space-y-2">
            {[5, 6, 7, 8, 9].map((rating) => (
              <label
                key={rating}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="rating"
                  checked={selectedRating === rating}
                  onChange={() => onRatingChange(rating)}
                  className="w-4 h-4 rounded bg-dark-hover border border-purple-500/30 cursor-pointer accent-purple-500"
                />
                <span className="text-gray-300 group-hover:text-purple-400 transition">
                  ⭐ {rating}+ Rating
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Year */}
      <div className="bg-dark-card rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('year')}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-dark-hover transition"
        >
          <span className="font-semibold text-white">Year</span>
          <ChevronDown
            size={18}
            className={`transition ${expandedSections.year ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.year && (
          <div className="px-4 py-3 border-t border-purple-500/10 max-h-60 overflow-y-auto space-y-2">
            {years.map((year) => (
              <label
                key={year}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="year"
                  checked={selectedYear === year}
                  onChange={() => onYearChange(year)}
                  className="w-4 h-4 rounded bg-dark-hover border border-purple-500/30 cursor-pointer accent-purple-500"
                />
                <span className="text-gray-300 group-hover:text-purple-400 transition">
                  {year}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
