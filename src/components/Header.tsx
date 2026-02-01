import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  onSearch: (query: string) => void;
  contentType?: 'movies' | 'tv';
  onContentTypeChange?: (type: 'movies' | 'tv') => void;
  category?: 'trending' | 'popular' | 'toprated' | 'upcoming';
  onCategoryChange?: (category: 'trending' | 'popular' | 'toprated' | 'upcoming') => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onSearch, 
  contentType = 'movies',
  onContentTypeChange,
  category = 'trending',
  onCategoryChange
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-dark-bg to-dark-bg/80 backdrop-blur-md border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-xl font-bold text-white">�</span>
            </div>
            <span className="text-2xl font-bold gradient-text hidden sm:inline">
              Movie hotbed
            </span>
          </Link>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-md mx-8"
          >
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 bg-dark-card border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/60 transition"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-300"
              >
                <Search size={20} />
              </button>
            </div>
          </form>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-purple-400 hover:text-purple-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-6 items-center">
            <button
              onClick={() => onCategoryChange?.('trending')}
              className={`font-medium transition ${
                category === 'trending'
                  ? 'text-purple-400'
                  : 'text-gray-300 hover:text-purple-400'
              }`}
            >
              Trending
            </button>
            <button
              onClick={() => onCategoryChange?.('popular')}
              className={`font-medium transition ${
                category === 'popular'
                  ? 'text-purple-400'
                  : 'text-gray-300 hover:text-purple-400'
              }`}
            >
              Popular
            </button>
            <button
              onClick={() => onCategoryChange?.('toprated')}
              className={`font-medium transition ${
                category === 'toprated'
                  ? 'text-purple-400'
                  : 'text-gray-300 hover:text-purple-400'
              }`}
            >
              Top Rated
            </button>
            
            {/* Content Type Toggle */}
            <div className="flex gap-2 bg-dark-card px-1 py-1 rounded-lg border border-purple-500/20">
              <button
                onClick={() => onContentTypeChange?.('movies')}
                className={`px-4 py-2 rounded transition font-medium ${
                  contentType === 'movies'
                    ? 'bg-purple-500 text-white'
                    : 'text-gray-300 hover:text-purple-400'
                }`}
              >
                🎬 Movies
              </button>
              <button
                onClick={() => onContentTypeChange?.('tv')}
                className={`px-4 py-2 rounded transition font-medium ${
                  contentType === 'tv'
                    ? 'bg-purple-500 text-white'
                    : 'text-gray-300 hover:text-purple-400'
                }`}
              >
                📺 TV Series
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="mt-4 md:hidden flex flex-col gap-3 pb-4">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 bg-dark-card border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-purple-400"
                >
                  <Search size={20} />
                </button>
              </div>
            </form>
            <button
              onClick={() => onCategoryChange?.('trending')}
              className={`text-left py-2 font-medium transition ${
                category === 'trending'
                  ? 'text-purple-400'
                  : 'text-gray-300 hover:text-purple-400'
              }`}
            >
              Trending
            </button>
            <button
              onClick={() => onCategoryChange?.('popular')}
              className={`text-left py-2 font-medium transition ${
                category === 'popular'
                  ? 'text-purple-400'
                  : 'text-gray-300 hover:text-purple-400'
              }`}
            >
              Popular
            </button>
            <button
              onClick={() => onCategoryChange?.('toprated')}
              className={`text-left py-2 font-medium transition ${
                category === 'toprated'
                  ? 'text-purple-400'
                  : 'text-gray-300 hover:text-purple-400'
              }`}
            >
              Top Rated
            </button>
            
            {/* Mobile Content Type Toggle */}
            <div className="flex gap-2 bg-dark-card px-1 py-1 rounded-lg border border-purple-500/20 mt-3">
              <button
                onClick={() => onContentTypeChange?.('movies')}
                className={`flex-1 px-3 py-2 rounded transition font-medium text-sm ${
                  contentType === 'movies'
                    ? 'bg-purple-500 text-white'
                    : 'text-gray-300 hover:text-purple-400'
                }`}
              >
                🎬 Movies
              </button>
              <button
                onClick={() => onContentTypeChange?.('tv')}
                className={`flex-1 px-3 py-2 rounded transition font-medium text-sm ${
                  contentType === 'tv'
                    ? 'bg-purple-500 text-white'
                    : 'text-gray-300 hover:text-purple-400'
                }`}
              >
                📺 TV Series
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
