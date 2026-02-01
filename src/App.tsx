import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { SearchPage } from './pages/SearchPage';
import { PersonDetailPage } from './pages/PersonDetailPage';
import './index.css';

function App() {
  const [contentType, setContentType] = useState<'movies' | 'tv'>('movies');
  const [category, setCategory] = useState<'trending' | 'popular' | 'toprated' | 'upcoming'>('trending');
  const navigate = useNavigate();

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}&type=${contentType}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-dark-bg">
      <Header 
        onSearch={handleSearch} 
        contentType={contentType}
        onContentTypeChange={setContentType}
        category={category}
        onCategoryChange={setCategory}
      />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage contentType={contentType} category={category} />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="/tv/:id" element={<MovieDetailPage isTVSeries={true} />} />
          <Route path="/search" element={<SearchPage contentType={contentType} />} />
          <Route path="/person/:id" element={<PersonDetailPage />} />
        </Routes>
      </main>

      <Footer onCategoryChange={setCategory} />
    </div>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
