# CineDB - Movie Database Application

A fully functional movie database web application built with React, TypeScript, and Vite, powered by The Movie Database (TMDB) API.

## 🎬 Features

- **Browse Movies**: Discover trending, popular, top-rated, and upcoming movies
- **Search**: Search movies by title with real-time results
- **Detailed Information**: View comprehensive movie details including:
  - Plot overview
  - Cast and crew information
  - Release dates and ratings
  - Runtime and genres
  - Video trailers
  - Similar movie recommendations
- **Premium UI**: Modern, dark-themed interface with gradient accents
- **Responsive Design**: Fully responsive layout that works on mobile, tablet, and desktop
- **Filter & Sort**: Filter movies by genre, rating, and year
- **Infinite Scroll**: Load more movies as you browse

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Icons**: Lucide React
- **API**: The Movie Database (TMDB) API

## 📦 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🔑 API Configuration

The app uses The Movie Database (TMDB) API. Your API key is already configured in the application:
- **API Key**: `41ee980e4b5f05f6693fda00eb7c4fd4`
- **API Endpoint**: `https://api.themoviedb.org/3`

To change the API key, edit [src/services/tmdbAPI.ts](src/services/tmdbAPI.ts)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── MovieCard.tsx   # Movie grid card component
│   ├── FilterSidebar.tsx # Filter and sort controls
│   ├── Hero.tsx        # Hero section
│   └── Footer.tsx      # Footer component
├── pages/              # Page components
│   ├── HomePage.tsx    # Trending movies home page
│   ├── MovieDetailPage.tsx # Detailed movie view
│   └── SearchPage.tsx  # Search and filter results
├── services/           # API integration
│   └── tmdbAPI.ts      # TMDB API wrapper
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## 🎨 Design Features

- **Premium Color Scheme**:
  - Primary: Purple (#9333ea)
  - Accent: Pink (#ec4899)
  - Dark Background: #0f172a
  - Dark Cards: #1e293b

- **Smooth Animations**:
  - Hover effects on movie cards
  - Gradient text effects
  - Transition effects on buttons and links

- **Accessibility**:
  - Semantic HTML
  - Proper contrast ratios
  - Keyboard navigation support
  - ARIA labels where needed

## 📝 Usage

### Home Page
- Displays trending movies for the current week
- Click on any movie card to view detailed information
- Use "Load More" button to browse more movies

### Movie Details
- View comprehensive movie information
- Watch official trailers (when available)
- Browse cast and crew information
- Explore similar movie recommendations

### Search
- Use the search bar in the header to search for movies
- Filter results by genre
- View detailed search results with pagination

## 🚀 Performance Optimizations

- Lazy loading of images
- Skeleton loaders while fetching data
- Efficient pagination with "Load More" pattern
- Optimized CSS with Tailwind purging
- Component code splitting with React Router

## 📄 License

This project uses The Movie Database (TMDB) API. Please refer to [TMDB's API Terms](https://www.themoviedb.org/settings/api) for usage rights and conditions.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📧 Support

For issues or questions, please open an issue in the repository.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
