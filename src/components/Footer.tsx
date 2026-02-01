import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  onCategoryChange?: (category: 'trending' | 'popular' | 'toprated' | 'upcoming') => void;
}

export const Footer: React.FC<FooterProps> = ({ onCategoryChange }) => {
  const navigate = useNavigate();

  const handleCategoryClick = (category: 'trending' | 'popular' | 'toprated' | 'upcoming') => {
    onCategoryChange?.(category);
    navigate('/');
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-dark-card border-t border-purple-500/20 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold text-white">🎥</span>
              </div>
              <span className="text-lg font-bold gradient-text">Movie hotbed</span>
            </div>
            <p className="text-gray-400 text-sm">
              Discover movies, explore ratings, and find your next favorite film or TV series.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <button 
                  onClick={() => handleCategoryClick('trending')}
                  className="hover:text-purple-400 transition"
                >
                  Trending
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCategoryClick('popular')}
                  className="hover:text-purple-400 transition"
                >
                  Popular
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCategoryClick('toprated')}
                  className="hover:text-purple-400 transition"
                >
                  Top Rated
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCategoryClick('upcoming')}
                  className="hover:text-purple-400 transition"
                >
                  Upcoming
                </button>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-semibold text-white mb-4">Information</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/akash-dp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center hover:bg-purple-500/40 transition"
                title="Follow us on LinkedIn"
              >
                <Linkedin size={20} className="text-white" />
              </a>
              <a
                href="https://instagram.com/akash_dp7"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center hover:bg-purple-500/40 transition"
                title="Follow us on Instagram"
              >
                <Instagram size={20} className="text-white" />
              </a>
              <a
                href="https://x.com/AkashDP777"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center hover:bg-purple-500/40 transition"
                title="Follow us on X"
              >
                <svg className="w-5 h-5 text-white fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.165-6.75-5.868 6.75h-3.308l7.732-8.835L2.882 2.25h6.6l4.888 6.469L18.244 2.25zM17.41 20.452h1.828L6.63 3.75H4.676l12.734 16.702z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-purple-500/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>&copy; 2026 Movie hotbed. All rights reserved.</p>
            <p>
              Powered by{' '}
              <a
                href="https://www.themoviedb.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 transition"
              >
                The Movie Database (TMDB)
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
